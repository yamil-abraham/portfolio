import { render } from '@react-email/components'
import { ContactConfirmation, confirmationText } from '@/emails/ContactConfirmation'
import {
  ContactNotification,
  notificationSubject,
  notificationText,
  type NotificationProps,
} from '@/emails/ContactNotification'

// Renders the two contact-form emails (templates live in emails/). Each has an
// HTML version and a plain-text fallback.

/** The message Yamil receives. Reply-To is the visitor, so "Reply" answers them. */
export async function notificationEmail(props: NotificationProps) {
  return {
    subject: notificationSubject(props).replace(/\s+/g, ' ').slice(0, 160),
    html: await render(ContactNotification(props)),
    text: notificationText(props),
  }
}

/** First name for the visitor's greeting, or "there" if it doesn't look like a name (e.g. a URL). */
export function greetingName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? ''
  return /^[\p{L}][\p{L}'’-]{0,29}$/u.test(first) ? first : 'there'
}

/** The visitor's confirmation. It never repeats their message (see ContactConfirmation). */
export async function confirmationEmail({ name }: { name: string }) {
  const greeting = greetingName(name)
  return {
    subject: 'Thanks for reaching out',
    html: await render(ContactConfirmation({ greetingName: greeting })),
    text: confirmationText(greeting),
  }
}
