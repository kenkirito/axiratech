import { LOGO_CID } from './email-logo'

/**
 * Email templates. Table-based layout with inline styles so they render in Gmail, Outlook and Apple Mail.
 * Every interpolated value is HTML-escaped by the caller-facing functions below.
 */

const SITE = 'axiratech.in'
const SITE_URL = `https://${SITE}`
const INFO = 'info@axiratech.in'

const C = {
  ink: '#10232a',
  text: '#1d2e35',
  muted: '#6b7b82',
  accent: '#b58863',
  accentDark: '#8f5a2e',
  page: '#f4efe9',
  card: '#ffffff',
  line: '#e8e0d8',
  soft: '#faf6f2',
}
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const initial = (name: string) => (name.trim().charAt(0) || '?').toUpperCase()
const firstName = (name: string) => name.trim().split(/\s+/)[0] || name

function formatIST(d: Date) {
  return d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) + ' IST'
}

/** Outer shell: hidden preheader, dark brand header with the embedded logo, white card body, footer. */
function shell(opts: { preheader: string; badge?: string; body: string; footer: string }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>AxiraTech</title>
</head>
<body style="margin:0;padding:0;background:${C.page};font-family:${FONT};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(opts.preheader)}&#8199;&zwnj;&#8199;&zwnj;&#8199;&zwnj;</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${C.page};">
<tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;">

    <!-- Header -->
    <tr><td style="background:${C.ink};border-radius:18px 18px 0 0;padding:22px 28px;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
        <td width="52" valign="middle">
          <img src="cid:${LOGO_CID}" width="44" height="44" alt="AxiraTech" style="display:block;border-radius:10px;border:0;outline:none;">
        </td>
        <td valign="middle" style="font-family:${FONT};font-size:20px;font-weight:700;letter-spacing:-0.01em;color:#e9ddd3;">AxiraTech</td>
        ${
          opts.badge
            ? `<td align="right" valign="middle"><span style="display:inline-block;background:${C.accent};color:${C.ink};font-size:11px;font-weight:800;letter-spacing:.12em;padding:6px 12px;border-radius:100px;">${escapeHtml(opts.badge)}</span></td>`
            : ''
        }
      </tr></table>
    </td></tr>
    <tr><td style="background:${C.accent};height:3px;line-height:3px;font-size:0;">&nbsp;</td></tr>

    <!-- Body -->
    <tr><td style="background:${C.card};padding:34px 28px 30px;">${opts.body}</td></tr>

    <!-- Footer -->
    <tr><td style="background:${C.soft};border:1px solid ${C.line};border-top:0;border-radius:0 0 18px 18px;padding:20px 28px;font-family:${FONT};font-size:12px;line-height:1.7;color:${C.muted};">
      ${opts.footer}
    </td></tr>

  </table>
  <div style="font-family:${FONT};font-size:11px;color:#9a9089;padding-top:16px;">AxiraTech &middot; <a href="${SITE_URL}" style="color:#9a9089;text-decoration:underline;">${SITE}</a></div>
</td></tr>
</table>
</body>
</html>`
}

/** Bulletproof button (works in Outlook, which ignores padding on <a>). */
function button(href: string, label: string, primary = true) {
  const bg = primary ? C.ink : C.card
  const fg = primary ? '#ffffff' : C.ink
  const border = primary ? C.ink : C.line
  return `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="display:inline-table;margin:0 10px 10px 0;"><tr>
    <td style="background:${bg};border:1px solid ${border};border-radius:100px;">
      <a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 24px;font-family:${FONT};font-size:14px;font-weight:700;color:${fg};text-decoration:none;">${escapeHtml(label)}</a>
    </td></tr></table>`
}

function row(label: string, value: string, last = false) {
  return `<tr>
    <td valign="top" style="padding:13px 0;${last ? '' : `border-bottom:1px solid ${C.line};`}font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.muted};width:110px;">${label}</td>
    <td valign="top" style="padding:13px 0;${last ? '' : `border-bottom:1px solid ${C.line};`}font-family:${FONT};font-size:15px;color:${C.text};">${value}</td>
  </tr>`
}

// ───────────────────────── Lead notification (to marketing + info) ─────────────────────────

export type Lead = { name: string; email: string; service: string; message: string; receivedAt?: Date }

export function leadSubject(l: Pick<Lead, 'name' | 'service'>) {
  return `New lead: ${l.name}${l.service ? ` · ${l.service}` : ''}`
}

export function leadEmail(l: Lead) {
  const when = formatIST(l.receivedAt ?? new Date())
  const name = escapeHtml(l.name)
  const email = escapeHtml(l.email)
  const service = l.service ? escapeHtml(l.service) : ''
  const replySubject = encodeURIComponent('Re: Your AxiraTech enquiry')

  const serviceChip = service
    ? `<span style="display:inline-block;background:${C.soft};border:1px solid ${C.line};color:${C.accentDark};font-size:13px;font-weight:700;padding:5px 13px;border-radius:100px;">${service}</span>`
    : `<span style="color:${C.muted};font-size:14px;">No service selected</span>`

  const body = `
    <div style="font-family:${FONT};font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${C.accentDark};margin-bottom:18px;">New project inquiry</div>

    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:22px;"><tr>
      <td width="56" valign="middle">
        <div style="width:48px;height:48px;line-height:48px;border-radius:50%;background:${C.accent};color:${C.ink};text-align:center;font-family:${FONT};font-size:20px;font-weight:800;">${escapeHtml(initial(l.name))}</div>
      </td>
      <td valign="middle">
        <div style="font-family:${FONT};font-size:24px;font-weight:800;letter-spacing:-0.02em;color:${C.text};line-height:1.2;">${name}</div>
        <div style="font-family:${FONT};font-size:14px;color:${C.muted};margin-top:2px;"><a href="mailto:${email}" style="color:${C.accentDark};text-decoration:none;font-weight:600;">${email}</a></div>
      </td>
    </tr></table>

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:26px;">
      ${row('Service', serviceChip)}
      ${row('Received', escapeHtml(when))}
      ${row('Source', `Contact form · ${SITE}`, true)}
    </table>

    <div style="font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.muted};margin-bottom:10px;">Their message</div>
    <div style="background:${C.soft};border-left:4px solid ${C.accent};border-radius:0 12px 12px 0;padding:18px 20px;font-family:${FONT};font-size:15px;line-height:1.75;color:${C.text};word-break:break-word;overflow-wrap:anywhere;margin-bottom:28px;">${escapeHtml(l.message).replace(/\r?\n/g, '<br>')}</div>

    ${button(`mailto:${l.email}?subject=${replySubject}`, `Reply to ${firstName(l.name)}`)}
  `

  const footer = `
    <strong style="color:${C.text};">Tip:</strong> hit <em>Reply</em> on this email to answer ${escapeHtml(firstName(l.name))} directly &mdash; their address is already set as the reply-to.<br>
    ${escapeHtml(firstName(l.name))} has been sent an automatic confirmation promising a reply within 24 hours.
  `

  const html = shell({
    preheader: `${l.name} wants to talk${l.service ? ` about ${l.service}` : ''}. Reply within 24 hours.`,
    badge: 'NEW LEAD',
    body,
    footer,
  })

  const text = `NEW LEAD — AxiraTech

${l.name} <${l.email}>
Service:  ${l.service || 'Not selected'}
Received: ${when}
Source:   Contact form (${SITE})

Message
-------
${l.message}

Reply to this email to answer ${firstName(l.name)} directly.
They've been sent an automatic confirmation promising a reply within 24 hours.
`
  return { html, text }
}

// ───────────────────────── Confirmation (to the visitor) ─────────────────────────

export function confirmationEmail(c: { name: string; service: string }) {
  const name = escapeHtml(firstName(c.name))
  const service = c.service ? escapeHtml(c.service) : ''

  const step = (n: string, title: string, desc: string, last = false) => `
    <tr>
      <td width="44" valign="top" style="padding:0 0 ${last ? 0 : 18}px;">
        <div style="width:32px;height:32px;line-height:32px;border-radius:50%;background:${C.ink};color:#e9ddd3;text-align:center;font-family:${FONT};font-size:13px;font-weight:800;">${n}</div>
      </td>
      <td valign="top" style="padding:0 0 ${last ? 0 : 18}px;font-family:${FONT};">
        <div style="font-size:15px;font-weight:700;color:${C.text};">${title}</div>
        <div style="font-size:14px;line-height:1.65;color:${C.muted};margin-top:2px;">${desc}</div>
      </td>
    </tr>`

  const body = `
    <h1 style="margin:0 0 12px;font-family:${FONT};font-size:26px;line-height:1.25;letter-spacing:-0.02em;color:${C.text};">Thanks ${name} &mdash; we&rsquo;ve got your message.</h1>
    <p style="margin:0 0 26px;font-family:${FONT};font-size:15px;line-height:1.75;color:${C.muted};">
      We&rsquo;ve received your enquiry${service ? ` about <strong style="color:${C.text};">${service}</strong>` : ''}.
      A member of our team will reply within <strong style="color:${C.text};">24 hours</strong>.
    </p>

    <div style="background:${C.soft};border:1px solid ${C.line};border-radius:14px;padding:22px 22px 20px;margin-bottom:26px;">
      <div style="font-family:${FONT};font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${C.accentDark};margin-bottom:18px;">What happens next</div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        ${step('1', 'We review your brief', 'We read what you sent and come prepared with the right questions.')}
        ${step('2', 'Free 30-minute discovery call', 'We talk through your goals, users and timeline.')}
        ${step('3', 'Detailed proposal', 'Scope, timeline and approach, typically within 48 hours of the call.', true)}
      </table>
    </div>

    <p style="margin:0 0 20px;font-family:${FONT};font-size:14px;line-height:1.7;color:${C.muted};">
      Something to add, or it&rsquo;s urgent? Just reply to this email or write to
      <a href="mailto:${INFO}" style="color:${C.accentDark};font-weight:700;text-decoration:none;">${INFO}</a>.
    </p>
    ${button(SITE_URL, 'Visit axiratech.in')}
  `

  const footer = `
    You&rsquo;re receiving this because this address was entered on the contact form at ${SITE}.
    If that wasn&rsquo;t you, you can safely ignore this email &mdash; nothing further will be sent.
  `

  const html = shell({
    preheader: `We've received your enquiry${c.service ? ` about ${c.service}` : ''} and will reply within 24 hours.`,
    body,
    footer,
  })

  const text = `Hi ${firstName(c.name)},

Thanks for getting in touch with AxiraTech. We've received your enquiry${c.service ? ` about ${c.service}` : ''} and a member of our team will reply within 24 hours.

What happens next
1. We review your brief.
2. Free 30-minute discovery call to talk through goals, users and timeline.
3. A detailed proposal, typically within 48 hours of the call.

Something to add, or it's urgent? Reply to this email or write to ${INFO}.

— The AxiraTech team
${SITE_URL}

You're receiving this because this address was entered on the contact form at ${SITE}. If that wasn't you, you can safely ignore this email.
`
  return { html, text }
}
