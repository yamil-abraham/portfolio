import {
  Body,
  Column,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from '@react-email/components'
import { profile } from '@/content/profile'
import { SITE_URL } from '@/lib/site'

// Brand colors, matching app/globals.css. No pure black or white, so mail
// clients that invert colors in dark mode keep the contrast readable.
export const C = {
  ink950: '#070a12',
  ink900: '#0b1020',
  ink800: '#121a2e',
  page: '#f3f4f7',
  card: '#fdfdfc',
  text: '#1b2233',
  muted: '#5b6476',
  line: '#e6e8ee',
  gold: '#e2b65c',
  goldSoft: '#fbf3e0',
  mist100: '#e7ecf5',
  mist400: '#8a96ad',
}

export const font =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

// Dark mode for clients that honor prefers-color-scheme (Apple Mail, Outlook
// for Mac, some mobile apps). Gmail ignores it and keeps the light design.
const darkCss = `
:root { color-scheme: light dark; supported-color-schemes: light dark; }
@media (prefers-color-scheme: dark) {
  .bg-page, body, html { background-color: ${C.ink950} !important; }
  .bg-dot { background-color: ${C.ink900} !important; color: ${C.mist100} !important; }
  .t-gold { color: ${C.gold} !important; }
  .bg-card { background-color: ${C.ink900} !important; border-color: ${C.ink800} !important; }
  .bg-soft { background-color: ${C.ink800} !important; }
  .t-text { color: ${C.mist100} !important; }
  .t-muted { color: ${C.mist400} !important; }
  .b-line { border-color: ${C.ink800} !important; }
}`

export const avatarUrl = `${SITE_URL}/images/email/avatar.png`
export const siteHost = SITE_URL.replace(/^https?:\/\//, '')

export function Layout({
  preview,
  eyebrow,
  children,
}: {
  preview: string
  eyebrow: string
  children: React.ReactNode
}) {
  return (
    <Html lang="en" className="bg-page" style={{ backgroundColor: C.page }}>
      <Head>
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <style>{darkCss}</style>
      </Head>
      <Preview>{preview}</Preview>
      {/* Body copies its style onto an inner cell without the class, so the page
          color lives on a wrapping section that the dark-mode CSS can reach. */}
      <Body style={{ margin: 0, fontFamily: font }}>
        <Section className="bg-page" style={{ backgroundColor: C.page }}>
          <Container style={{ maxWidth: 560, margin: '0 auto', padding: '32px 16px' }}>
            <Section
              style={{
                backgroundColor: C.ink900,
                borderRadius: '14px 14px 0 0',
                padding: '20px 28px',
                borderBottom: `3px solid ${C.gold}`,
              }}
            >
              <Row>
                <Column style={{ width: 52 }}>
                  <Img src={avatarUrl} width="44" height="44" alt="" style={{ borderRadius: 22 }} />
                </Column>
                <Column>
                  <Text style={{ margin: 0, color: C.mist100, fontSize: 15, fontWeight: 600 }}>
                    {profile.name}
                  </Text>
                  <Text style={{ margin: 0, color: C.gold, fontSize: 12 }}>{eyebrow}</Text>
                </Column>
              </Row>
            </Section>
            <Section
              className="bg-card"
              style={{
                backgroundColor: C.card,
                borderRadius: '0 0 14px 14px',
                border: `1px solid ${C.line}`,
                borderTop: 'none',
                padding: '28px 28px 8px',
              }}
            >
              {children}
            </Section>
            <Text
              className="t-muted"
              style={{ color: C.muted, fontSize: 12, lineHeight: '18px', textAlign: 'center' }}
            >
              {profile.name} · {profile.role} ·{' '}
              <Link href={SITE_URL} style={{ color: C.muted, textDecoration: 'underline' }}>
                {siteHost}
              </Link>
            </Text>
          </Container>
        </Section>
      </Body>
    </Html>
  )
}

export const p = { margin: '0 0 16px', fontSize: 15, lineHeight: '24px', color: C.text }
