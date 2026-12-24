const MAX_ENTRIES = 2000

/**
 * Client IP for server-side throttling. Prefer the platform-set header and
 * the rightmost forwarded hop so a caller cannot choose its own bucket by
 * prepending x-forwarded-for entries.
 */
export function clientIp(request: Request): string {
  const realIp = request.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const hops = forwarded
      .split(',')
      .map((hop) => hop.trim())
      .filter(Boolean)
    if (hops.length) return hops[hops.length - 1]
  }
  return 'unknown'
}

export function createRateLimiter({
  windowMs,
  max,
  maxEntries = MAX_ENTRIES,
}: {
  windowMs: number
  max: number
  maxEntries?: number
}) {
  const requests = new Map<string, number[]>()

  return function isLimited(key: string): boolean {
    const now = Date.now()
    const recent = (requests.get(key) ?? []).filter((stamp) => now - stamp < windowMs)
    requests.delete(key)
    if (recent.length >= max) {
      requests.set(key, recent)
      return true
    }
    recent.push(now)
    requests.set(key, recent)
    if (requests.size > maxEntries) {
      const oldest = requests.keys().next().value
      if (oldest !== undefined) requests.delete(oldest)
    }
    return false
  }
}

/**
 * Reads a request body only up to maxBytes so validation never parses an
 * unbounded payload. Returns null when the body exceeds the cap.
 */
export async function readLimitedBody(
  request: Request,
  maxBytes: number,
): Promise<string | null> {
  const declared = request.headers.get('content-length')
  if (declared !== null) {
    const declaredBytes = Number(declared)
    if (Number.isFinite(declaredBytes) && declaredBytes > maxBytes) return null
  }
  const reader = request.body?.getReader()
  if (!reader) return ''

  const chunks: Uint8Array[] = []
  let total = 0
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue
      total += value.byteLength
      if (total > maxBytes) {
        await reader.cancel()
        return null
      }
      chunks.push(value)
    }
  } catch {
    await reader.cancel().catch(() => undefined)
    return ''
  }

  const bytes = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  return new TextDecoder().decode(bytes)
}
