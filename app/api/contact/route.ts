import { Resend } from 'resend'
import { z } from 'zod'
import { clientIp, rateLimit } from '@/lib/rate-limit'

const ContactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().max(200),
  message: z.string().trim().min(10).max(5000),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(0).optional(),
})

export async function POST(request: Request) {
  if (!rateLimit(`contact:${clientIp(request)}`, 5, 60 * 60 * 1000)) {
    return Response.json({ error: 'Too many messages. Please try again later.' }, { status: 429 })
  }

  const parsed = ContactSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: 'Please check the form fields and try again.' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !to) {
    return Response.json(
      { error: 'The contact form is not configured yet. Please email me directly.' },
      { status: 503 },
    )
  }

  const { name, email, message } = parsed.data
  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
    to,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  })

  if (error) {
    console.error('Contact email failed:', error)
    return Response.json(
      { error: 'Your message could not be sent. Please email me directly.' },
      { status: 502 },
    )
  }

  return Response.json({ ok: true })
}
