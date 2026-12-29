import { NextResponse, type NextRequest } from 'next/server'
import { Resend } from 'resend'

export const runtime = 'nodejs'

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 10
const rateLimitBuckets = new Map<string, { count: number; expiresAt: number }>()

function getRateLimitKey(request: NextRequest) {
  const directClient = request.headers.get('x-real-ip')
  const forwardedFor = request.headers.get('x-forwarded-for')
  return directClient?.trim() || forwardedFor?.split(',').at(-1)?.trim() || 'unknown-client'
}

function isRateLimited(key: string) {
  const now = Date.now()

  if (rateLimitBuckets.size > 1000) {
    for (const [bucketKey, bucket] of rateLimitBuckets) {
      if (bucket.expiresAt <= now) rateLimitBuckets.delete(bucketKey)
    }
  }

  const current = rateLimitBuckets.get(key)

  if (!current || current.expiresAt <= now) {
    rateLimitBuckets.set(key, {
      count: 1,
      expiresAt: now + RATE_LIMIT_WINDOW_MS,
    })
    return false
  }

  current.count += 1
  return current.count > RATE_LIMIT_MAX_REQUESTS
}

function getCleanString(value: unknown, maximumLength: number) {
  if (typeof value !== 'string') return null
  const cleaned = value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
  return cleaned.length > 0 && cleaned.length <= maximumLength ? cleaned : null
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (!origin || !/^https?:\/\/[^/?#\\\s]+$/i.test(origin)) return false

  const forwardedHost = request.headers.get('x-forwarded-host')
  const requestHost = forwardedHost === null
    ? request.headers.get('host')
    : forwardedHost.split(',')[0]?.trim()
  if (!requestHost) return false

  try {
    const parsedOrigin = new URL(origin)
    return !parsedOrigin.username && !parsedOrigin.password &&
      parsedOrigin.host.toLowerCase() === requestHost.toLowerCase()
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: 'This request could not be verified.' }, { status: 403 })
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ error: 'Please submit a valid form.' }, { status: 415 })
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > 12_000) {
    return NextResponse.json({ error: 'The submitted form is too large.' }, { status: 413 })
  }

  if (isRateLimited(getRateLimitKey(request))) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 },
    )
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Please submit a valid form.' }, { status: 400 })
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return NextResponse.json({ error: 'Please submit a valid form.' }, { status: 400 })
  }

  const values = payload as Record<string, unknown>
  if (typeof values.website === 'string' && values.website.length > 0) {
    return NextResponse.json({ success: true }, { status: 201 })
  }

  const name = getCleanString(values.name, 120)
  const phone = getCleanString(values.phone, 40)
  const email = getCleanString(values.email, 320)?.toLowerCase() ?? null
  const message = getCleanString(values.message, 5000)
  const phoneDigits = phone?.replace(/\D/g, '') ?? ''

  if (
    !name ||
    !phone ||
    !/^[+\d\s().-]+$/.test(phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message
  ) {
    return NextResponse.json(
      { error: 'Check your name, phone, email, and message, then try again.' },
      { status: 400 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !from || !to) {
    return NextResponse.json(
      { error: 'We could not send your request right now. Please try again later.' },
      { status: 503 },
    )
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New contact request from ${name}`,
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`,
    })

    if (error) {
      return NextResponse.json(
        { error: 'We could not send your request right now. Please try again later.' },
        { status: 503 },
      )
    }

    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: 'We could not send your request right now. Please try again later.' },
      { status: 503 },
    )
  }
}
