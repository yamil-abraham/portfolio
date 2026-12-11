'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { parseMeta, visibleText, type ChatMeta } from '@/lib/chat-meta'
import { AnswerExtras } from './AnswerExtras'
import { ASK_EVENT } from './CommandPalette'
import { RichText } from './RichText'
import { SparkIcon } from './icons'

// `content` is what the visitor sees and what goes back to the API as history;
// the hidden metadata line is parsed into `meta` once the reply is complete.
type Message = { role: 'user' | 'assistant'; content: string; meta?: ChatMeta | null }

const SUGGESTIONS = [
  'What does Yamil do today?',
  'Has he built multi-agent systems?',
  'Walk me through his best LLM project',
  'Which clouds and vector databases has he used?',
  'Why would he be a good fit for my team?',
]

const OFFLINE_REPLY =
  'The assistant is taking a short break. In the meantime you can browse #experience and #projects, or send Yamil a message in #contact.'

const MAX_HISTORY = 11 // odd, so the trimmed history still starts with a user message

export function AskMe() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  // Questions sent from the ⌘K palette.
  const askRef = useRef<(q: string) => void>(() => {})
  useEffect(() => {
    const onAsk = (e: Event) => askRef.current((e as CustomEvent<string>).detail)
    window.addEventListener(ASK_EVENT, onAsk)
    return () => window.removeEventListener(ASK_EVENT, onAsk)
  }, [])

  async function ask(question: string) {
    const q = question.trim()
    if (!q || busy) return
    const next: Message = { role: 'user', content: q }
    const history: Message[] = [...messages, next]
      .slice(-MAX_HISTORY)
      .map(({ role, content }) => ({ role, content }))
    setMessages([...history, { role: 'assistant', content: '' }])
    setInput('')
    setBusy(true)

    const write = (content: string, meta?: ChatMeta | null) =>
      setMessages((prev) => [...prev.slice(0, -1), { role: 'assistant', content, meta }])

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      if (res.status === 503) return write(OFFLINE_REPLY)
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}))
        return write(data.error ?? 'Sorry, something went wrong. Please try again.')
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let text = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        text += decoder.decode(value, { stream: true })
        write(visibleText(text))
      }
      write(
        visibleText(text) || 'Sorry, I didn’t get an answer. Please try again.',
        parseMeta(text),
      )
    } catch {
      write('Sorry, I couldn’t reach the assistant. Please check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    askRef.current = ask
  })

  const hasConversation = messages.length > 0

  return (
    <section id="ask" aria-labelledby="ask-heading" className="scroll-mt-16 lg:scroll-mt-24">
      <div className="border-ink-700 from-ink-800/80 to-ink-900/80 shadow-violet-glow/10 relative overflow-hidden rounded-2xl border bg-linear-to-b p-5 shadow-2xl sm:p-6">
        <div
          aria-hidden="true"
          className="bg-violet-glow/20 absolute -top-24 -right-24 size-64 rounded-full blur-3xl"
        />

        <div className="relative flex items-center gap-3">
          <Image src="/images/avatar.png" alt="" width={40} height={60} className="h-10 w-auto" />
          <div>
            <h2 id="ask-heading" className="flex items-center gap-1.5 font-semibold text-mist-100">
              Ask me anything about Yamil <SparkIcon className="text-gold-400 size-4" />
            </h2>
            <p className="text-xs text-mist-400">
              An AI assistant grounded on his CV and projects. Built by him, of course.
            </p>
          </div>
          {hasConversation && (
            <button
              type="button"
              onClick={() => setMessages([])}
              disabled={busy}
              className="ml-auto text-xs text-mist-500 hover:text-mist-100 disabled:opacity-50"
            >
              Clear
            </button>
          )}
        </div>

        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          className={`relative mt-4 space-y-3 overflow-y-auto pr-1 text-sm ${hasConversation ? 'max-h-96' : ''}`}
        >
          <AnimatePresence initial={false}>
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={m.role === 'user' ? 'flex justify-end' : 'flex'}
              >
                <div
                  className={
                    m.role === 'user'
                      ? 'bg-gold-400 text-ink-950 max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2'
                      : 'border-ink-700 bg-ink-950/60 max-w-[92%] rounded-2xl rounded-bl-sm border px-3.5 py-2.5'
                  }
                >
                  {m.role === 'assistant' ? (
                    m.content ? (
                      <>
                        <RichText text={m.content} />
                        {m.meta && (
                          <AnswerExtras
                            meta={m.meta}
                            showFollowups={i === messages.length - 1 && !busy}
                            onAsk={ask}
                          />
                        )}
                      </>
                    ) : (
                      <TypingDots />
                    )
                  ) : (
                    m.content
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {!hasConversation && (
          <ul className="relative mt-4 flex flex-wrap gap-2" aria-label="Suggested questions">
            {SUGGESTIONS.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => ask(s)}
                  className="border-ink-600 bg-ink-900/60 hover:border-gold-400 hover:text-gold-300 rounded-full border px-3 py-1.5 text-xs text-mist-300 transition"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault()
            ask(input)
          }}
          className="relative mt-4 flex gap-2"
        >
          <label htmlFor="ask-input" className="sr-only">
            Your question
          </label>
          <input
            id="ask-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            placeholder="e.g. Has he worked with Azure OpenAI?"
            className="border-ink-600 bg-ink-950/70 focus:border-gold-400 flex-1 rounded-full border px-4 py-2.5 text-sm text-mist-100 placeholder:text-mist-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="bg-gold-400 text-ink-950 hover:bg-gold-300 rounded-full px-4 py-2.5 text-sm font-semibold transition disabled:opacity-50"
          >
            {busy ? '…' : 'Ask'}
          </button>
        </form>
      </div>
    </section>
  )
}

function TypingDots() {
  return (
    <span className="flex gap-1 py-1" aria-label="Thinking">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 animate-bounce rounded-full bg-mist-400 motion-reduce:animate-none"
          style={{ animationDelay: `${i * 120}ms` }}
        />
      ))}
    </span>
  )
}
