import { Button, Column, Row, Section, Text } from '@react-email/components'
import type { Category, Triage } from '@/lib/contact-triage'
import { C, Layout, p } from './Layout'

export type NotificationProps = {
  name: string
  email: string
  message: string
  triage: Triage | null
  location: string | null
  receivedAt: string
}

const BADGE: Record<Category, { bg: string; fg: string; emoji: string }> = {
  Recruiter: { bg: '#e6f4ea', fg: '#1e6b3a', emoji: '💼' },
  Client: { bg: '#fbf3e0', fg: '#8a6417', emoji: '🤝' },
  Collaboration: { bg: '#ece9fb', fg: '#4b3fa8', emoji: '✨' },
  Other: { bg: '#eef0f4', fg: '#4a5263', emoji: '💬' },
  Spam: { bg: '#fdeaea', fg: '#9b2c2c', emoji: '🚫' },
}

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] ?? name
}

export function notificationSubject({ name, triage }: Pick<NotificationProps, 'name' | 'triage'>) {
  if (!triage) return `New message from ${name} via your portfolio`
  return `[${triage.category}] ${name}: ${triage.summary}`
}

export function ContactNotification(props: NotificationProps) {
  const { name, email, message, triage, location, receivedAt } = props
  const badge = triage ? BADGE[triage.category] : null
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Re: your message on my portfolio')}`
  const details: [string, string][] = [
    ['Email', email],
    ...(location ? ([['From', location]] as [string, string][]) : []),
    ['Received', receivedAt],
  ]

  return (
    <Layout
      preview={
        triage ? `${triage.category}: ${triage.summary}` : `${name}: ${message.slice(0, 90)}`
      }
      eyebrow="New message from your portfolio"
    >
      {badge && triage && (
        <Text
          style={{
            margin: '0 0 12px',
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: 999,
            backgroundColor: badge.bg,
            color: badge.fg,
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {badge.emoji} {triage.category}
        </Text>
      )}
      <Text
        className="t-text"
        style={{ ...p, margin: '0 0 4px', fontSize: 22, lineHeight: '30px', fontWeight: 700 }}
      >
        {name}
      </Text>
      {triage && (
        <Text
          className="t-muted"
          style={{ ...p, color: C.muted, fontSize: 14, margin: '0 0 20px' }}
        >
          <span style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase' }}>
            AI summary ·{' '}
          </span>
          {triage.summary}
        </Text>
      )}

      <Section style={{ margin: '0 0 20px' }}>
        {details.map(([label, value]) => (
          <Row key={label}>
            <Column style={{ width: 84 }}>
              <Text className="t-muted" style={{ margin: '0 0 6px', fontSize: 13, color: C.muted }}>
                {label}
              </Text>
            </Column>
            <Column>
              <Text className="t-text" style={{ margin: '0 0 6px', fontSize: 13, color: C.text }}>
                {value}
              </Text>
            </Column>
          </Row>
        ))}
      </Section>

      <Section
        className="bg-soft"
        style={{
          backgroundColor: '#f7f8fb',
          borderLeft: `3px solid ${C.gold}`,
          borderRadius: 8,
          padding: '14px 18px',
          margin: '0 0 24px',
        }}
      >
        {message.split(/\n{2,}/).map((para, i) => (
          <Text
            key={i}
            className="t-text"
            style={{
              margin: '0 0 10px',
              fontSize: 15,
              lineHeight: '24px',
              color: C.text,
              whiteSpace: 'pre-line',
            }}
          >
            {para}
          </Text>
        ))}
      </Section>

      <Button
        href={replyHref}
        style={{
          backgroundColor: C.gold,
          color: C.ink900,
          padding: '11px 22px',
          borderRadius: 999,
          fontSize: 14,
          fontWeight: 700,
          textDecoration: 'none',
        }}
      >
        Reply to {firstName(name)}
      </Button>
      <Text className="t-muted" style={{ ...p, fontSize: 12, color: C.muted, marginTop: 16 }}>
        Or just hit reply: it goes straight to {email}.
      </Text>
    </Layout>
  )
}

export function notificationText({
  name,
  email,
  message,
  triage,
  location,
  receivedAt,
}: NotificationProps) {
  return [
    triage ? `[${triage.category}] ${triage.summary}` : 'New portfolio message',
    `From: ${name} <${email}>${location ? `\nLocation: ${location}` : ''}\nReceived: ${receivedAt}`,
    message,
    `(Reply to this email to answer ${firstName(name)} directly.)`,
  ].join('\n\n')
}
