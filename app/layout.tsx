import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { profile } from '@/content/profile'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

const title = `${profile.name} · ${profile.role}`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: profile.tagline,
  keywords: [
    'AI Engineer',
    'LLM',
    'RAG',
    'Multi-agent systems',
    'LangChain',
    'LlamaIndex',
    'FastAPI',
    profile.name,
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    title,
    description: profile.tagline,
    siteName: profile.name,
  },
  twitter: { card: 'summary_large_image', title, description: profile.tagline },
}

export const viewport: Viewport = {
  themeColor: '#070a12',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh font-sans leading-relaxed">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
