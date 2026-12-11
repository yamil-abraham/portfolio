import { profile } from '@/content/profile'
import { SITE_URL } from '@/lib/site'

// Emails sent by the contact form. Each has an HTML version with inline styles
// (most email clients ignore <style>) and a plain-text fallback.

type Contact = { name: string; email: string; message: string }

const GOLD = '#e2b65c' // gold-400 in app/globals.css
const INK = '#0b1020'
const MUTED = '#5b6476'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name
}

/** First name for the visitor's greeting, or "there" if it doesn't look like a name (e.g. a URL). */
function greetingName(name: string): string {
  const first = firstName(name)
  return /^[\p{L}][\p{L}'’-]{0,29}$/u.test(first) ? first : 'there'
}

function layout(preheader: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#f4f5f8;">
<span style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f8;padding:32px 16px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;border-top:4px solid ${GOLD};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:${INK};">
<tr><td style="padding:32px 32px 8px;">${body}</td></tr>
<tr><td style="padding:16px 32px 28px;font-size:12px;line-height:18px;color:${MUTED};border-top:1px solid #eceef3;">
${escapeHtml(profile.name)} · ${escapeHtml(profile.role)} · <a href="${SITE_URL}" style="color:${MUTED};">${SITE_URL.replace(/^https?:\/\//, '')}</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`
}

/** The message Yamil receives. Reply-To is the visitor, so "Reply" answers them. */
export function notificationEmail({ name, email, message }: Contact) {
  const subject = `New message from ${name} via your portfolio`
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>')
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Re: your message on my portfolio')}`

  const html = layout(
    `${name}: ${message.slice(0, 90)}`,
    `<p style="margin:0 0 4px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${MUTED};">New portfolio message</p>
<h1 style="margin:0 0 20px;font-size:22px;line-height:28px;">${escapeHtml(name)}</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px;font-size:14px;line-height:22px;">
<tr><td style="padding-right:12px;color:${MUTED};">Email</td><td><a href="mailto:${escapeHtml(email)}" style="color:${INK};">${escapeHtml(email)}</a></td></tr>
</table>
<div style="margin:0 0 24px;padding:16px 18px;background:#f7f8fb;border-left:3px solid ${GOLD};border-radius:6px;font-size:15px;line-height:24px;white-space:normal;">${safeMessage}</div>
<a href="${replyHref}" style="display:inline-block;margin:0 0 24px;padding:10px 20px;background:${GOLD};color:${INK};text-decoration:none;font-weight:600;font-size:14px;border-radius:999px;">Reply to ${escapeHtml(firstName(name))}</a>`,
  )

  const text = `New portfolio message\n\nFrom: ${name} <${email}>\n\n${message}\n\n(Reply to this email to answer ${firstName(name)} directly.)`
  return { subject, html, text }
}

/**
 * The confirmation the visitor receives. It never repeats their message, so the
 * form can't be used to send arbitrary text to someone else's address.
 */
export function confirmationEmail({ name }: Pick<Contact, 'name'>) {
  const subject = 'Thanks for reaching out'
  const greeting = `Hi ${greetingName(name)},`
  const lines = [
    'Thanks for your message. It reached me and I’ll get back to you personally, usually within two business days.',
    'In the meantime, you can see my recent work on my portfolio or connect with me on LinkedIn.',
  ]

  const html = layout(
    lines[0],
    `<p style="margin:0 0 16px;font-size:15px;line-height:24px;">${escapeHtml(greeting)}</p>
${lines.map((l) => `<p style="margin:0 0 16px;font-size:15px;line-height:24px;">${escapeHtml(l)}</p>`).join('\n')}
<p style="margin:0 0 24px;font-size:14px;">
<a href="${SITE_URL}/#projects" style="color:${INK};font-weight:600;">See my projects</a>
<span style="color:${MUTED};">&nbsp;·&nbsp;</span>
<a href="${profile.links.linkedin}" style="color:${INK};font-weight:600;">LinkedIn</a>
</p>
<p style="margin:0 0 24px;font-size:15px;line-height:24px;">Best,<br><strong>${escapeHtml(profile.name)}</strong><br><span style="color:${MUTED};font-size:13px;">${escapeHtml(`${profile.role} · ${profile.focus}`)}</span></p>`,
  )

  const text = `${greeting}\n\n${lines.join('\n\n')}\n\nProjects: ${SITE_URL}/#projects\nLinkedIn: ${profile.links.linkedin}\n\nBest,\n${profile.name}\n${profile.role} · ${profile.focus}`
  return { subject, html, text }
}
