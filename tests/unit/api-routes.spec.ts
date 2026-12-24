import { test, expect } from '@playwright/test'
import { POST as contactPost } from '../../app/api/contact/route'
import { POST as trackPost } from '../../app/api/track/route'
import { profile } from '../../lib/portfolio-data'

const nativeFetch = globalThis.fetch
const originalKey = process.env.RESEND_API_KEY
const originalTo = process.env.CONTACT_TO_EMAIL
const originalFrom = process.env.CONTACT_FROM_EMAIL

function jsonRequest(path: string, body: unknown, ip: string) {
  return new Request(`http://localhost${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify(body),
  })
}

function uniqueIp() {
  const n = Math.floor(Math.random() * 200) + 1
  return `198.51.100.${n}`
}

const validMessage = {
  name: 'QA Tester',
  email: 'qa@example.com',
  subject: 'OJT inquiry',
  message: 'Hello from the unit test.',
  channel: 'institutional',
}

test.describe('app/api/contact route', () => {
  test.afterEach(() => {
    globalThis.fetch = nativeFetch
    if (originalKey === undefined) delete process.env.RESEND_API_KEY
    else process.env.RESEND_API_KEY = originalKey
    if (originalTo === undefined) delete process.env.CONTACT_TO_EMAIL
    else process.env.CONTACT_TO_EMAIL = originalTo
    if (originalFrom === undefined) delete process.env.CONTACT_FROM_EMAIL
    else process.env.CONTACT_FROM_EMAIL = originalFrom
  })

  test('rejects malformed and non-object payloads', async () => {
    const raw = await contactPost(
      new Request('http://localhost/api/contact', { method: 'POST', body: 'not-json' }),
    )
    expect(raw.status).toBe(400)
    expect((await raw.json()).code).toBe('invalid_json')

    for (const payload of [null, [], 'text']) {
      const res = await contactPost(jsonRequest('/api/contact', payload, uniqueIp()))
      expect(res.status).toBe(400)
    }
  })

  test('rejects invalid fields before touching email delivery', async () => {
    const badEmail = await contactPost(
      jsonRequest('/api/contact', { ...validMessage, email: 'nope' }, uniqueIp()),
    )
    expect(badEmail.status).toBe(400)
    expect((await badEmail.json()).code).toBe('invalid_email')

    const longMessage = await contactPost(
      jsonRequest('/api/contact', { ...validMessage, message: 'x'.repeat(5001) }, uniqueIp()),
    )
    expect(longMessage.status).toBe(400)
    expect((await longMessage.json()).code).toBe('invalid_message')

    const badChannel = await contactPost(
      jsonRequest('/api/contact', { ...validMessage, channel: 'custom' }, uniqueIp()),
    )
    expect(badChannel.status).toBe(400)
    expect((await badChannel.json()).code).toBe('invalid_channel')

    const headerInjection = await contactPost(
      jsonRequest('/api/contact', { ...validMessage, subject: 'Hello\r\nBcc: x@example.com' }, uniqueIp()),
    )
    expect(headerInjection.status).toBe(400)
    expect((await headerInjection.json()).code).toBe('invalid_subject')

    const oversized = await contactPost(
      jsonRequest('/api/contact', { ...validMessage, message: 'x'.repeat(20 * 1024) }, uniqueIp()),
    )
    expect(oversized.status).toBe(413)
    expect((await oversized.json()).code).toBe('payload_too_large')
  })

  test('returns 503 with fallback instruction when Resend is not configured', async () => {
    delete process.env.RESEND_API_KEY
    const res = await contactPost(jsonRequest('/api/contact', validMessage, uniqueIp()))
    expect(res.status).toBe(503)
    expect((await res.json()).code).toBe('email_not_configured')
  })

  test('sends through Resend with reply-to, recipients and escaped HTML', async () => {
    process.env.RESEND_API_KEY = 'test-key'
    process.env.CONTACT_TO_EMAIL = 'owner@example.com, second@example.com'
    process.env.CONTACT_FROM_EMAIL = 'Portfolio <contact@example.com>'
    let seenUrl = ''
    let seenInit: RequestInit | undefined
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      seenUrl = String(input)
      seenInit = init
      return new Response(JSON.stringify({ id: 'email_123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }) as typeof fetch

    const res = await contactPost(
      jsonRequest(
        '/api/contact',
        { ...validMessage, message: '<script>alert(1)</script>' },
        uniqueIp(),
      ),
    )
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ ok: true })
    expect(seenUrl).toBe('https://api.resend.com/emails')
    const headers = new Headers(seenInit?.headers)
    expect(headers.get('Authorization')).toBe('Bearer test-key')
    const sent = JSON.parse(String(seenInit?.body))
    expect(sent.from).toBe('Portfolio <contact@example.com>')
    expect(sent.to).toEqual(['owner@example.com', 'second@example.com'])
    expect(sent.reply_to).toBe('qa@example.com')
    expect(sent.subject).toContain('institutional')
    expect(sent.html).not.toContain('<script>')
    expect(sent.html).toContain('&lt;script&gt;')
  })

  test('defaults Both inboxes delivery to school and personal addresses', async () => {
    process.env.RESEND_API_KEY = 'test-key'
    delete process.env.CONTACT_TO_EMAIL
    let seenInit: RequestInit | undefined
    globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
      seenInit = init
      return new Response(JSON.stringify({ id: 'email_both' }), { status: 200 })
    }) as typeof fetch

    const res = await contactPost(
      jsonRequest('/api/contact', { ...validMessage, channel: 'both' }, uniqueIp()),
    )
    expect(res.status).toBe(200)
    const sent = JSON.parse(String(seenInit?.body))
    expect(sent.to).toEqual([profile.email, profile.personalEmail])
    expect(sent.to).toHaveLength(2)
  })

  test('returns 502 when Resend rejects the message, and rate limits per IP', async () => {
    process.env.RESEND_API_KEY = 'test-key'
    globalThis.fetch = (async () =>
      new Response('upstream error', { status: 500 })) as typeof fetch
    const ip = uniqueIp()
    const failed = await contactPost(jsonRequest('/api/contact', validMessage, ip))
    expect(failed.status).toBe(502)
    expect((await failed.json()).code).toBe('send_failed')

    for (let i = 0; i < 5; i += 1) {
      await contactPost(jsonRequest('/api/contact', validMessage, ip))
    }
    const limited = await contactPost(jsonRequest('/api/contact', validMessage, ip))
    expect(limited.status).toBe(429)
    expect((await limited.json()).code).toBe('rate_limited')
  })

  test('rate limits the rightmost forwarded hop, not a client-supplied prefix', async () => {
    process.env.RESEND_API_KEY = 'test-key'
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ id: 'ok' }), { status: 200 })) as typeof fetch
    const sharedHop = `203.0.113.${Math.floor(Math.random() * 200) + 1}`
    for (let i = 0; i < 5; i += 1) {
      const res = await contactPost(
        jsonRequest('/api/contact', validMessage, `198.51.100.${i + 1}, ${sharedHop}`),
      )
      expect(res.status).toBe(200)
    }
    const limited = await contactPost(
      jsonRequest('/api/contact', validMessage, `192.0.2.99, ${sharedHop}`),
    )
    expect(limited.status).toBe(429)
  })
})

test.describe('app/api/track route', () => {
  test.afterEach(() => {
    globalThis.fetch = nativeFetch
  })

  test('rejects oversized, malformed and non-object payloads', async () => {
    const huge = await trackPost(
      new Request('http://localhost/api/track', {
        method: 'POST',
        body: JSON.stringify({ site: 'root', pad: 'x'.repeat(9000) }),
      }),
    )
    expect(huge.status).toBe(413)

    const bad = await trackPost(
      new Request('http://localhost/api/track', { method: 'POST', body: 'nope' }),
    )
    expect(bad.status).toBe(400)

    const missingSite = await trackPost(
      new Request('http://localhost/api/track', {
        method: 'POST',
        body: JSON.stringify({ path: '/' }),
      }),
    )
    expect(missingSite.status).toBe(400)
  })

  test('rejects wrong site, invalid fields and bad paths', async () => {
    const wrongSite = await trackPost(
      new Request('http://localhost/api/track', {
        method: 'POST',
        body: JSON.stringify({ site: 'other', type: 'pageview', path: '/' }),
      }),
    )
    expect(wrongSite.status).toBe(400)
    expect((await wrongSite.json()).code).toBe('invalid_payload')

    for (const payload of [
      { site: 'root', type: 'pageview', path: '//evil.example' },
      { site: 'root', type: 'pageview' },
      { site: 'root', type: 'click', path: '/' },
      { site: 'root', type: 'pageview', path: '/', extra: { data: 'x'.repeat(3000) } },
    ]) {
      const res = await trackPost(
        new Request('http://localhost/api/track', {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
      )
      expect(res.status).toBe(400)
    }
  })

  test('forwards a clean beacon to Pulse and maps upstream errors', async () => {
    let seenBody = ''
    globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
      seenBody = String(init?.body)
      return new Response(null, { status: 204 })
    }) as typeof fetch
    const ok = await trackPost(
      new Request('http://localhost/api/track', {
        method: 'POST',
        body: JSON.stringify({
          site: 'root',
          type: 'event',
          path: '/projects',
          title: 'Projects',
          referrer: '',
          session: 's_abc123',
          screen: '1440x900',
          lang: 'en-US',
          extra: { name: 'open_note', data: { id: 'miow' } },
          timestamp: Date.now(),
          injected: 'drop-me',
        }),
      }),
    )
    expect(ok.status).toBe(204)
    const forwarded = JSON.parse(seenBody)
    expect(forwarded.site).toBe('root')
    expect(forwarded.type).toBe('event')
    expect(forwarded.path).toBe('/projects')
    expect(forwarded.extra).toEqual({ name: 'open_note', data: { id: 'miow' } })
    expect(forwarded.injected).toBeUndefined()

    globalThis.fetch = (async () =>
      new Response(null, { status: 503 })) as typeof fetch
    const failed = await trackPost(
      new Request('http://localhost/api/track', {
        method: 'POST',
        body: JSON.stringify({ site: 'root', type: 'pageview', path: '/' }),
      }),
    )
    expect(failed.status).toBe(502)
  })

  test('rate limits relay traffic per IP', async () => {
    globalThis.fetch = (async () =>
      new Response(null, { status: 204 })) as typeof fetch
    const ip = uniqueIp()
    for (let i = 0; i < 60; i += 1) {
      const res = await trackPost(
        new Request('http://localhost/api/track', {
          method: 'POST',
          headers: { 'x-forwarded-for': ip },
          body: JSON.stringify({ site: 'root', type: 'pageview', path: '/' }),
        }),
      )
      expect(res.status).toBe(204)
    }
    const limited = await trackPost(
      new Request('http://localhost/api/track', {
        method: 'POST',
        headers: { 'x-forwarded-for': ip },
        body: JSON.stringify({ site: 'root', type: 'pageview', path: '/' }),
      }),
    )
    expect(limited.status).toBe(429)
  })
})
