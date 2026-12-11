'use client'

import { useState } from 'react'
import { profile } from '@/content/profile'
import { SectionHeading } from './SectionHeading'
import { MailIcon } from './icons'

type Status = { state: 'idle' | 'sending' | 'sent' } | { state: 'error'; message: string }

const inputClass =
  'w-full rounded-lg border border-ink-700 bg-ink-900/70 px-3.5 py-2.5 text-sm text-mist-100 placeholder:text-mist-500 transition focus:border-gold-400 focus:outline-none'

function str(value: string, fallback: string) {
  const text = value.trim() || fallback
  return `"${text.length > 42 ? `${text.slice(0, 42)}…` : text}"`
}

/** A live, editor-styled preview of the message being written. */
function CodePreview({ name, email, message }: { name: string; email: string; message: string }) {
  const lines: React.ReactNode[] = [
    <>
      <span className="text-violet-300">const</span> <span className="text-sky-300">message</span>{' '}
      <span className="text-mist-500">=</span> {'{'}
    </>,
    <>
      {'  '}
      <span className="text-sky-300">from</span>:{' '}
      <span className="text-amber-300">{str(name, 'your name')}</span>,
    </>,
    <>
      {'  '}
      <span className="text-sky-300">email</span>:{' '}
      <span className="text-amber-300">{str(email, 'you@company.com')}</span>,
    </>,
    <>
      {'  '}
      <span className="text-sky-300">body</span>:{' '}
      <span className="text-amber-300">{str(message, 'Hi Yamil, …')}</span>,
    </>,
    <>{'}'}</>,
    <> </>,
    <>
      <span className="text-sky-300">yamil</span>.<span className="text-emerald-300">reply</span>(
      <span className="text-sky-300">message</span>)
    </>,
  ]
  return (
    <div
      aria-hidden="true"
      className="border-ink-700 bg-ink-900 hidden rounded-xl border font-mono text-xs leading-6 md:block"
    >
      <div className="border-ink-700 flex gap-1.5 border-b px-4 py-3">
        <span className="size-2.5 rounded-full bg-rose-400/70" />
        <span className="size-2.5 rounded-full bg-amber-300/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 text-mist-500">contact.ts</span>
      </div>
      <pre className="overflow-x-auto p-4 text-mist-300">
        {lines.map((line, i) => (
          <div key={i}>
            <span className="mr-4 inline-block w-4 text-right text-mist-500 select-none">
              {i + 1}
            </span>
            {line}
          </div>
        ))}
      </pre>
    </div>
  )
}

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const website = new FormData(e.currentTarget).get('website')
    setStatus({ state: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website: website || undefined }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error ?? 'Something went wrong.')
      setStatus({ state: 'sent' })
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      setStatus({
        state: 'error',
        message: err instanceof Error ? err.message : 'Something went wrong.',
      })
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 lg:scroll-mt-24"
    >
      <SectionHeading id="contact">Contact</SectionHeading>
      <h3 className="text-2xl font-bold text-mist-100">Let’s build something with AI.</h3>
      <p className="mt-2">
        Hiring for an AI role, or have a product that needs LLMs in production? Send me a message
        and I’ll get back to you. You can also write to{' '}
        <a href={`mailto:${profile.email}`} className="text-gold-300 font-medium hover:underline">
          {profile.email}
        </a>
        .
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <form onSubmit={onSubmit} className="space-y-3" noValidate={false}>
          <label className="block">
            <span className="sr-only">Name</span>
            <input
              className={inputClass}
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={100}
              autoComplete="name"
            />
          </label>
          <label className="block">
            <span className="sr-only">Email</span>
            <input
              className={inputClass}
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={200}
              autoComplete="email"
            />
          </label>
          <label className="block">
            <span className="sr-only">Message</span>
            <textarea
              className={`${inputClass} min-h-36 resize-y`}
              placeholder="What are you working on?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              minLength={10}
              maxLength={5000}
            />
          </label>
          {/* Honeypot for bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <button
            type="submit"
            disabled={status.state === 'sending'}
            className="bg-gold-400 text-ink-950 hover:bg-gold-300 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-60"
          >
            <MailIcon className="size-4" />
            {status.state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" aria-live="polite" className="min-h-5 text-sm">
            {status.state === 'sent' && (
              <span className="text-emerald-300">
                Thanks! Your message is on its way, and a confirmation is heading to your inbox.
              </span>
            )}
            {status.state === 'error' && <span className="text-rose-300">{status.message}</span>}
          </p>
        </form>
        <CodePreview name={name} email={email} message={message} />
      </div>
    </section>
  )
}
