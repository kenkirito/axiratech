import { NextRequest, NextResponse } from 'next/server'
import nodemailer, { type Transporter } from 'nodemailer'
import { confirmationEmail, leadEmail, leadSubject } from '@/lib/email-templates'
import { LOGO_CID, LOGO_PNG } from '@/lib/email-logo'

export const runtime = 'nodejs'

const DEFAULT_LEAD_TO = 'info@axiratech.in' // used if MARKETING_EMAIL isn't set
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SERVICES = new Set(['Web Development', 'Mobile App', 'AI / ML Solution', 'UI/UX Design', 'Cloud & DevOps', 'Other'])

/** Reads an env var by its canonical name, falling back to the lowercase spelling. */
const env = (name: string) => process.env[name] ?? process.env[name.toLowerCase()]

// Strip CR/LF so user input can never split the subject line or inject headers.
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim()
const field = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

// ── Rate limit: 5 submissions / 10 min per IP. In-memory, so per server instance (best-effort on serverless). ──
const hits = new Map<string, { n: number; reset: number }>()
function limited(ip: string) {
  const now = Date.now()
  const h = hits.get(ip)
  if (!h || now > h.reset) {
    hits.set(ip, { n: 1, reset: now + 10 * 60_000 })
    if (hits.size > 5000) Array.from(hits).forEach(([k, v]) => { if (now > v.reset) hits.delete(k) })
    return false
  }
  h.n += 1
  return h.n > 5
}

// ── reCAPTCHA ──
async function verifyCaptcha(token: string, ip: string): Promise<boolean> {
  const secret = env('RECAPTCHA_SECRET_KEY')
  if (!secret || !token) return false
  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(8000),
    })
    const data = (await res.json()) as { success?: boolean; score?: number; action?: string }
    if (!data.success) return false
    // v3 returns a score and the action we asked for; v2 checkbox just returns success.
    if ((env('RECAPTCHA_VERSION') || 'v3') === 'v3') return data.action === 'contact' && (data.score ?? 0) >= 0.5
    return true
  } catch (e) {
    console.error('reCAPTCHA verification failed:', e instanceof Error ? e.message : e)
    return false
  }
}

// ── SMTP ──
let transport: Transporter | null = null
function getTransport(): Transporter | null {
  const host = env('SMTP_HOST'), user = env('SMTP_USER'), pass = env('SMTP_PASS')
  if (!host || !user || !pass) return null
  transport ??= nodemailer.createTransport({
    host,
    port: Number(env('SMTP_PORT') || 465),
    secure: (env('SMTP_SECURE') ?? 'true') === 'true',
    auth: { user, pass },
  })
  return transport
}

const CONTACT_EMAIL = 'info@axiratech.in'

// Embedded (CID) logo so it displays without remote-image loading.
const logoAttachment = { filename: 'axiratech-logo.png', content: LOGO_PNG, cid: LOGO_CID, contentDisposition: 'inline' as const }

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (limited(ip)) return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 })

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: real users never fill this hidden field. Pretend success so bots move on.
  if (field(body.website, 200)) return NextResponse.json({ ok: true })

  const name = oneLine(field(body.name, 100))
  const email = oneLine(field(body.email, 254))
  const service = SERVICES.has(field(body.service, 50)) ? field(body.service, 50) : ''
  const message = field(body.message, 5000)

  if (!name || !email || !message) return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })

  const mailer = getTransport()
  if (!mailer) {
    console.error('SMTP is not configured (need SMTP_HOST, SMTP_USER, SMTP_PASS).')
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 503 })
  }

  // reCAPTCHA. In production this is strict. In local dev a missing token is tolerated, because
  // Google refuses to issue tokens on `localhost` unless that domain is added to the key's settings.
  if (env('RECAPTCHA_SECRET_KEY')) {
    const token = field(body.captchaToken, 4096)
    if (!token && process.env.NODE_ENV !== 'production') {
      console.warn('[dev] No reCAPTCHA token received; skipping verification outside production.')
    } else if (!(await verifyCaptcha(token, ip))) {
      return NextResponse.json({ error: 'reCAPTCHA check failed. Please try again.' }, { status: 400 })
    }
  } else if (process.env.NODE_ENV === 'production') {
    console.error('RECAPTCHA_SECRET_KEY is not set; refusing contact submissions in production.')
    return NextResponse.json({ error: 'Email service is not configured.' }, { status: 503 })
  }

  const fromAddr = env('EMAIL_FROM') || env('SMTP_USER')
  // Every lead goes to MARKETING_EMAIL (comma-separated is fine) and always to the shared inbox, de-duplicated.
  const leadTo = Array.from(
    new Set(
      [...(env('MARKETING_EMAIL') || DEFAULT_LEAD_TO).split(','), CONTACT_EMAIL]
        .map(a => a.trim().toLowerCase())
        .filter(Boolean),
    ),
  )

  const lead = leadEmail({ name, email, service, message })

  // 1) New-lead notification to the team. If this fails, tell the visitor so they can retry.
  try {
    await mailer.sendMail({
      from: `AxiraTech Contact <${fromAddr}>`,
      to: leadTo,
      replyTo: { name, address: email },
      subject: leadSubject({ name, service }),
      text: lead.text,
      html: lead.html,
      attachments: [logoAttachment],
    })
  } catch (e) {
    // Log the reason, never the credentials.
    console.error('SMTP send failed (lead notification):', e instanceof Error ? e.message : e)
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 502 })
  }

  const thanks = confirmationEmail({ name, service })
  // 2) Confirmation to the person who filled the form. Best effort: the lead is already safely delivered.
  //    It deliberately doesn't echo their message back, so the form can't be used to send arbitrary text to a third party.
  try {
    await mailer.sendMail({
      from: `AxiraTech <${fromAddr}>`,
      to: { name, address: email },
      replyTo: fromAddr,
      subject: 'We received your enquiry — AxiraTech',
      text: thanks.text,
      html: thanks.html,
      attachments: [logoAttachment],
    })
  } catch (e) {
    console.error('SMTP send failed (confirmation to visitor):', e instanceof Error ? e.message : e)
  }

  return NextResponse.json({ ok: true })
}
