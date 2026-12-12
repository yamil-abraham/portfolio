'use client'

import Image from 'next/image'
import { caseStudies } from '@/content/case-studies'
import { motion } from 'motion/react'
import type { ChatMeta, Source } from '@/lib/chat-meta'
import { ArrowUpRightIcon } from './icons'

const KIND_LABEL: Record<Source['kind'], string> = {
  experience: 'Experience',
  project: 'Project',
  skills: 'Profile',
  education: 'Profile',
}

/** Project cards, sources and follow-up questions under an assistant reply. */
export function AnswerExtras({
  meta,
  showFollowups,
  onAsk,
}: {
  meta: ChatMeta
  showFollowups: boolean
  onAsk: (question: string) => void
}) {
  const cards = meta.sources.filter((s) => s.project).slice(0, 2)
  if (!meta.sources.length && !(showFollowups && meta.followups.length)) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="mt-3 space-y-3"
    >
      {cards.length > 0 && (
        <div className={`grid gap-2 ${cards.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {cards.map(({ project: p }) => {
            if (!p) return null
            // A case study beats an outside link: it stays on the site.
            const link = caseStudies[p.id] ? { href: `/projects/${p.id}` } : p.links?.[0]
            const external = !!link && /^https?:/.test(link.href)
            return (
              <a
                key={p.id}
                href={link?.href ?? '#projects'}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group border-ink-700 bg-ink-900/80 hover:border-gold-500/50 flex items-center gap-3 rounded-xl border p-2 transition"
              >
                {p.image ? (
                  <Image
                    src={p.image}
                    alt=""
                    width={56}
                    height={42}
                    sizes="56px"
                    className="h-10 w-14 shrink-0 rounded-md object-cover"
                  />
                ) : (
                  <span className="bg-ink-800 text-gold-300 grid h-10 w-14 shrink-0 place-items-center rounded-md text-[10px] font-semibold">
                    {p.metric ?? p.category}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-mist-100">
                    {p.name}
                  </span>
                  <span className="block truncate text-[11px] text-mist-400">{p.org}</span>
                </span>
                <ArrowUpRightIcon className="group-hover:text-gold-300 size-4 shrink-0 text-mist-500 transition" />
              </a>
            )
          })}
        </div>
      )}

      {meta.sources.length > 0 && (
        <p className="flex flex-wrap items-center gap-1.5 text-[11px] text-mist-500">
          <span>Sources:</span>
          {meta.sources.map((s) => (
            <a
              key={s.id}
              href={s.href}
              className="border-ink-700 hover:border-gold-500/50 hover:text-gold-300 rounded-full border px-2 py-0.5 text-mist-400 transition"
            >
              {s.kind === 'skills' || s.kind === 'education'
                ? s.label
                : `${KIND_LABEL[s.kind]} · ${s.label}`}
            </a>
          ))}
        </p>
      )}

      {showFollowups && meta.followups.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Follow-up questions">
          {meta.followups.map((q) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => onAsk(q)}
                className="border-gold-500/40 text-gold-300 hover:bg-gold-400 hover:text-ink-950 rounded-full border px-2.5 py-1 text-xs transition"
              >
                {q}
              </button>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}
