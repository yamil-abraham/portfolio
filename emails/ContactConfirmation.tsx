import { Column, Img, Link, Row, Section, Text } from '@react-email/components'
import { profile, projects } from '@/content/profile'
import { SITE_URL } from '@/lib/site'
import { C, Layout, avatarUrl, p, siteHost } from './Layout'

// The visitor's confirmation. It never repeats their message, so the form
// can't be used to send arbitrary text to someone else's inbox.

const STEPS = [
  { title: 'Message received', detail: 'It’s in my inbox, not a shared queue.' },
  { title: 'I read it personally', detail: 'No bots on this side of the conversation.' },
  { title: 'You hear back', detail: 'Usually within two business days.' },
]

const HIGHLIGHT_IDS = ['rankabove', 'ey-capital-edge']

export function ContactConfirmation({ greetingName }: { greetingName: string }) {
  const highlights = HIGHLIGHT_IDS.map((id) => projects.find((pr) => pr.id === id)).filter(
    (pr) => pr !== undefined,
  )

  return (
    <Layout
      preview="Thanks for reaching out. I’ll get back to you personally."
      eyebrow="Thanks for reaching out"
    >
      <Text className="t-text" style={{ ...p, fontSize: 20, lineHeight: '28px', fontWeight: 700 }}>
        Hi {greetingName} 👋
      </Text>
      <Text className="t-text" style={p}>
        Thanks for your message. It reached me, and I’ll reply personally.
      </Text>

      <Section
        className="bg-soft b-line"
        style={{
          backgroundColor: C.goldSoft,
          borderRadius: 12,
          padding: '16px 18px 4px',
          margin: '4px 0 24px',
        }}
      >
        <Text
          className="t-muted"
          style={{
            margin: '0 0 12px',
            fontSize: 11,
            letterSpacing: 1,
            textTransform: 'uppercase',
            color: C.muted,
          }}
        >
          What happens next
        </Text>
        {STEPS.map((step, i) => (
          <Row key={step.title} style={{ marginBottom: 12 }}>
            <Column style={{ width: 36, verticalAlign: 'top' }}>
              <Text
                className={i === 0 ? undefined : 'bg-dot'}
                style={{
                  margin: 0,
                  width: 24,
                  height: 24,
                  lineHeight: '24px',
                  borderRadius: 12,
                  textAlign: 'center',
                  fontSize: 12,
                  fontWeight: 700,
                  backgroundColor: i === 0 ? C.gold : C.card,
                  color: C.ink900,
                  border: `1px solid ${C.gold}`,
                }}
              >
                {i === 0 ? '✓' : i + 1}
              </Text>
            </Column>
            <Column>
              <Text
                className="t-text"
                style={{ margin: 0, fontSize: 14, fontWeight: 600, color: C.text }}
              >
                {step.title}
              </Text>
              <Text className="t-muted" style={{ margin: 0, fontSize: 13, color: C.muted }}>
                {step.detail}
              </Text>
            </Column>
          </Row>
        ))}
      </Section>

      <Text className="t-text" style={{ ...p, marginBottom: 12, fontWeight: 600 }}>
        While you wait, two projects I’m proud of:
      </Text>
      {highlights.map((pr) => (
        <Section
          key={pr.id}
          className="b-line"
          style={{
            border: `1px solid ${C.line}`,
            borderRadius: 12,
            padding: '14px 16px',
            marginBottom: 10,
          }}
        >
          <Row>
            <Column>
              <Link
                href={`${SITE_URL}/#projects`}
                className="t-text"
                style={{ fontSize: 15, fontWeight: 700, color: C.text, textDecoration: 'none' }}
              >
                {pr.name} →
              </Link>
              <Text
                className="t-muted"
                style={{ margin: '4px 0 0', fontSize: 13, lineHeight: '20px', color: C.muted }}
              >
                {pr.solution}
              </Text>
            </Column>
            {pr.metric && (
              <Column style={{ width: 130, textAlign: 'right', verticalAlign: 'top' }}>
                <Text
                  className="t-gold"
                  style={{
                    margin: 0,
                    display: 'inline-block',
                    padding: '3px 10px',
                    borderRadius: 999,
                    border: `1px solid ${C.gold}`,
                    color: '#9a7428',
                    fontSize: 11,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {pr.metric}
                </Text>
              </Column>
            )}
          </Row>
        </Section>
      ))}

      <Row style={{ margin: '24px 0 8px' }}>
        <Column style={{ width: 56, verticalAlign: 'top' }}>
          <Img src={avatarUrl} width="44" height="44" alt="" style={{ borderRadius: 22 }} />
        </Column>
        <Column>
          <Text className="t-text" style={{ margin: 0, fontSize: 15, color: C.text }}>
            Best,
            <br />
            <strong>{profile.name}</strong>
          </Text>
          <Text className="t-muted" style={{ margin: '2px 0 0', fontSize: 13, color: C.muted }}>
            {profile.role} · {profile.focus}
          </Text>
          <Text style={{ margin: '6px 0 0', fontSize: 13 }}>
            <Link href={SITE_URL} className="t-gold" style={{ color: '#9a7428', fontWeight: 600 }}>
              {siteHost}
            </Link>
            <span style={{ color: C.muted }}> · </span>
            <Link
              href={profile.links.linkedin}
              className="t-gold"
              style={{ color: '#9a7428', fontWeight: 600 }}
            >
              LinkedIn
            </Link>
            <span style={{ color: C.muted }}> · </span>
            <Link
              href={profile.links.github}
              className="t-gold"
              style={{ color: '#9a7428', fontWeight: 600 }}
            >
              GitHub
            </Link>
          </Text>
        </Column>
      </Row>

      <Text
        className="t-muted"
        style={{ ...p, fontSize: 13, lineHeight: '20px', color: C.muted, marginTop: 16 }}
      >
        P.S. Curious about something specific? The AI assistant on{' '}
        <Link href={`${SITE_URL}/#ask`} style={{ color: C.muted, textDecoration: 'underline' }}>
          {siteHost}
        </Link>{' '}
        answers questions about my work in seconds. I built it, so be nice to it.
      </Text>
      <Text
        className="t-muted"
        style={{ ...p, fontSize: 11, lineHeight: '16px', color: C.mist400 }}
      >
        You’re getting this because someone sent a message from {siteHost} with this address. If it
        wasn’t you, you can ignore this email.
      </Text>
    </Layout>
  )
}

export function confirmationText(greetingName: string) {
  return [
    `Hi ${greetingName},`,
    'Thanks for your message. It reached me, and I’ll reply personally, usually within two business days.',
    `While you wait, you can see my projects at ${SITE_URL}/#projects or ask the AI assistant on my site about my work: ${SITE_URL}/#ask`,
    `Best,\n${profile.name}\n${profile.role} · ${profile.focus}\nLinkedIn: ${profile.links.linkedin}`,
    `You’re getting this because someone sent a message from ${siteHost} with this address. If it wasn’t you, you can ignore this email.`,
  ].join('\n\n')
}
