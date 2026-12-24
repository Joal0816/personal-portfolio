import { NextResponse } from 'next/server'
import { clientIp, createRateLimiter, readLimitedBody } from '../../../lib/api-guards'

const MAX_BODY_BYTES = 8192
const PULSE_TRACK_URL = 'https://pulse.joalvergs.tech/api/track'
const trackRateLimited = createRateLimiter({ windowMs: 60_000, max: 60 })
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/

function validText(value: unknown, max: number, pattern?: RegExp): string | null {
  if (typeof value !== 'string' || value.length > max || CONTROL_CHARS.test(value)) return null
  if (pattern && !pattern.test(value)) return null
  return value
}

function optionalText(value: unknown, max: number, pattern?: RegExp): string | null {
  if (value === undefined) return ''
  return validText(value, max, pattern)
}

function cleanExtra(value: unknown): Record<string, unknown> | null {
  if (value === undefined) return {}
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const raw = value as Record<string, unknown>
  const extra: Record<string, unknown> = {}
  if (raw.name !== undefined) {
    const name = validText(raw.name, 128)
    if (name === null) return null
    extra.name = name
  }
  if (raw.data !== undefined) {
    try {
      const serialized = JSON.stringify(raw.data)
      if (serialized === undefined || Buffer.byteLength(serialized) > 2048) return null
      extra.data = JSON.parse(serialized)
    } catch {
      return null
    }
  }
  return extra
}

/**
 * Same-origin beacon relay for the self-hosted Pulse tracker (/p.js).
 * Accepts only the sanitized pageview/event shape, then forwards that clean
 * payload to Pulse so the portfolio is not an open relay.
 */
export async function POST(request: Request) {
  if (trackRateLimited(clientIp(request))) {
    return NextResponse.json({ ok: false, code: 'rate_limited' }, { status: 429 })
  }

  const raw = await readLimitedBody(request, MAX_BODY_BYTES)
  if (raw === null) {
    return NextResponse.json({ ok: false, code: 'payload_too_large' }, { status: 413 })
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return NextResponse.json({ ok: false, code: 'invalid_json' }, { status: 400 })
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return NextResponse.json({ ok: false, code: 'invalid_payload' }, { status: 400 })
  }
  const payload = parsed as Record<string, unknown>

  if (payload.site !== 'root') {
    return NextResponse.json({ ok: false, code: 'invalid_payload' }, { status: 400 })
  }
  const type = payload.type === undefined ? 'pageview' : payload.type
  if (type !== 'pageview' && type !== 'event') {
    return NextResponse.json({ ok: false, code: 'invalid_payload' }, { status: 400 })
  }
  const path = validText(payload.path, 1024, /^\/(?!\/)/)
  const title = optionalText(payload.title, 256)
  const referrer = optionalText(payload.referrer, 1024)
  const session = optionalText(payload.session, 64, /^[A-Za-z0-9_-]*$/)
  const screen = optionalText(payload.screen, 16, /^\d{1,5}x\d{1,5}$/)
  const lang = optionalText(payload.lang, 32, /^[A-Za-z0-9-]*$/)
  const extra = cleanExtra(payload.extra)
  if (
    path === null ||
    title === null ||
    referrer === null ||
    session === null ||
    screen === null ||
    lang === null ||
    extra === null
  ) {
    return NextResponse.json({ ok: false, code: 'invalid_payload' }, { status: 400 })
  }

  const now = Date.now()
  const timestamp =
    typeof payload.timestamp === 'number' &&
    Number.isFinite(payload.timestamp) &&
    Math.abs(payload.timestamp - now) <= 24 * 60 * 60 * 1000
      ? Math.trunc(payload.timestamp)
      : now

  const clean = {
    site: 'root',
    type,
    path,
    title,
    referrer,
    session,
    screen,
    lang,
    extra,
    timestamp,
  }

  try {
    const response = await fetch(PULSE_TRACK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'PortfolioPulseProxy/1.0',
      },
      body: JSON.stringify(clean),
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    })
    if (!response.ok) {
      return NextResponse.json({ ok: false, code: 'upstream_error' }, { status: 502 })
    }
    return new NextResponse(null, { status: 204 })
  } catch {
    return NextResponse.json({ ok: false, code: 'upstream_unreachable' }, { status: 502 })
  }
}
