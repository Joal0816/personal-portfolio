import { NextResponse } from 'next/server'
import { clientIp, createRateLimiter, readLimitedBody } from '../../../lib/api-guards'
import { profile } from '../../../lib/portfolio-data'

const MAX_BODY_BYTES = 16 * 1024
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const isRateLimited = createRateLimiter({ windowMs: WINDOW_MS, max: MAX_PER_WINDOW })
const CHANNELS = ['both', 'institutional', 'personal'] as const
type ContactChannel = (typeof CHANNELS)[number]
const CRLF = /[\r\n]/

const LIMITS = {
  name: 120,
  email: 254,
  subject: 200,
  message: 5000,
} as const

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function recipients(channel: ContactChannel): string[] {
  const configured = process.env.CONTACT_TO_EMAIL
    ?.split(',')
    .map((value) => value.trim())
    .filter(Boolean)
  if (configured?.length) return configured
  if (channel === 'both') return [profile.email, profile.personalEmail]
  if (channel === 'personal') return [profile.personalEmail]
  return [profile.email]
}

export async function POST(request: Request) {
  if (isRateLimited(clientIp(request))) {
    return NextResponse.json(
      { ok: false, code: 'rate_limited', message: 'Too many messages. Please try again later.' },
      { status: 429 },
    )
  }

  const raw = await readLimitedBody(request, MAX_BODY_BYTES)
  if (raw === null) {
    return NextResponse.json(
      { ok: false, code: 'payload_too_large', message: 'Request body is too large.' },
      { status: 413 },
    )
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return NextResponse.json(
      { ok: false, code: 'invalid_json', message: 'Invalid request body.' },
      { status: 400 },
    )
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return NextResponse.json(
      { ok: false, code: 'invalid_json', message: 'Invalid request body.' },
      { status: 400 },
    )
  }
  const payload = parsed as Record<string, unknown>

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const subject = typeof payload.subject === 'string' ? payload.subject.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  const rawChannel = payload.channel === undefined ? 'both' : payload.channel

  if (!name || name.length > LIMITS.name || CRLF.test(name)) {
    return NextResponse.json({ ok: false, code: 'invalid_name' }, { status: 400 })
  }
  if (!email || email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, code: 'invalid_email' }, { status: 400 })
  }
  if (!subject || subject.length > LIMITS.subject || CRLF.test(subject)) {
    return NextResponse.json({ ok: false, code: 'invalid_subject' }, { status: 400 })
  }
  if (!message || message.length > LIMITS.message) {
    return NextResponse.json({ ok: false, code: 'invalid_message' }, { status: 400 })
  }
  if (
    typeof rawChannel !== 'string' ||
    !CHANNELS.includes(rawChannel as ContactChannel)
  ) {
    return NextResponse.json({ ok: false, code: 'invalid_channel' }, { status: 400 })
  }
  const channel = rawChannel as ContactChannel

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        code: 'email_not_configured',
        message: 'Server email delivery is not configured; use the mail app fallback.',
      },
      { status: 503 },
    )
  }

  const to = recipients(channel)
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>'
  const fullSubject = `[Portfolio / ${channel}] ${subject}`
  const text = [
    `From: ${name} <${email}>`,
    `Reply-To: ${email}`,
    `Channel: ${channel}`,
    `Sent: ${new Date().toISOString()}`,
    '',
    message,
  ].join('\n')
  const html = `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
<p><strong>Channel:</strong> ${escapeHtml(channel)}</p>
<p><strong>Sent:</strong> ${escapeHtml(new Date().toISOString())}</p>
<hr />
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: fullSubject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(12000),
    })

    if (!response.ok) {
      console.error('Resend rejected contact email', response.status)
      return NextResponse.json(
        { ok: false, code: 'send_failed', message: 'Email service rejected the message.' },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Resend request failed', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json(
      { ok: false, code: 'send_failed', message: 'Could not reach the email service.' },
      { status: 502 },
    )
  }
}
