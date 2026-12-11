import { Resend } from 'resend'
import { z } from 'zod'
import { profile } from '@/content/profile'
import { confirmationEmail, notificationEmail } from '@/lib/contact-emails'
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

  const contact = parsed.data
  const from = process.env.CONTACT_FROM_EMAIL
  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: from || 'Portfolio <onboarding@resend.dev>',
    to,
    replyTo: contact.email,
    ...notificationEmail(contact),
  })

  if (error) {
    console.error('Contact email failed:', error)
    return Response.json(
      { error: 'Your message could not be sent. Please email me directly.' },
      { status: 502 },
    )
  }

  // Resend's shared test sender can only write to the account owner, so the
  // confirmation needs a verified domain in CONTACT_FROM_EMAIL. Replies to it
  // go to Yamil's inbox. A failure here doesn't fail the request: the message
  // was already delivered.
  if (from) {
    const { error: confirmError } = await resend.emails.send({
      from,
      to: contact.email,
      replyTo: profile.email,
      ...confirmationEmail(contact),
    })
    if (confirmError) console.error('Confirmation email failed:', confirmError)
  }

  return Response.json({ ok: true })
}
