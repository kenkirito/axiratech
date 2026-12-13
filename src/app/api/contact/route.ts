import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const TO = 'reyansh@axiratech.in'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SERVICES = new Set([
  'Web Development',
  'Mobile App',
  'AI / ML Solution',
  'UI/UX Design',
  'Cloud & DevOps',
  'Other',
])

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

// Strip CR/LF so user input can never inject headers or split the subject line.
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim()

const field = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set; contact form cannot send email.')
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 503 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const name = oneLine(field(body.name, 100))
  const email = oneLine(field(body.email, 254))
  const service = SERVICES.has(field(body.service, 50)) ? field(body.service, 50) : ''
  const message = field(body.message, 5000)

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
  }

  const cell = 'padding:12px 0;border-bottom:1px solid #e5e7eb;'
  const label = 'color:#6b7280;font-size:13px;width:120px;'
  const html = `
    <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#f5f5f7;padding:32px;border-radius:16px;">
      <h2 style="font-family:sans-serif;color:#0f0f0f;margin:0 0 24px;font-size:24px;">New Contact from AxiraTech</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="${cell}${label}">Name</td><td style="${cell}color:#0f0f0f;font-weight:600;">${escapeHtml(name)}</td></tr>
        <tr><td style="${cell}${label}">Email</td><td style="${cell}"><a href="mailto:${escapeHtml(email)}" style="color:#b58863;font-weight:600;">${escapeHtml(email)}</a></td></tr>
        <tr><td style="${cell}${label}">Service</td><td style="${cell}color:#0f0f0f;">${escapeHtml(service) || '—'}</td></tr>
        <tr><td style="padding:12px 0;${label}vertical-align:top;">Message</td><td style="padding:12px 0;color:#0f0f0f;line-height:1.7;">${escapeHtml(message).replace(/\n/g, '<br>')}</td></tr>
      </table>
      <p style="margin:24px 0 0;font-size:12px;color:#9ca3af;">Sent from axiratech.com contact form</p>
    </div>
  `

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: 'AxiraTech Contact <onboarding@resend.dev>',
    to: TO,
    replyTo: email,
    subject: `New Project Inquiry from ${name}`,
    html,
  })

  if (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
