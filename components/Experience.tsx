'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { experience } from '@/content/profile'
import { SectionHeading } from './SectionHeading'
import { Tags } from './Tags'
import { ArrowUpRightIcon, ChevronIcon } from './icons'

export function Experience() {
  const [open, setOpen] = useState<string | null>(experience[0].id)

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 lg:scroll-mt-24"
    >
      <SectionHeading id="experience">Experience</SectionHeading>
      <ol className="border-ink-700 relative space-y-3 border-l pl-6">
        {experience.map((job) => {
          const isOpen = open === job.id
          return (
            <li key={job.id} className="relative">
              <span
                aria-hidden="true"
                className={`ring-ink-950 absolute top-6 -left-[29px] size-2.5 rounded-full ring-4 ${
                  job.end === 'Present' ? 'bg-gold-400' : 'bg-ink-600'
                }`}
              />
              <div
                className={`rounded-xl border p-4 transition ${
                  isOpen ? 'border-ink-700 bg-ink-900/70' : 'hover:bg-ink-900/40 border-transparent'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : job.id)}
                  aria-expanded={isOpen}
                  aria-controls={`job-${job.id}`}
                  className="flex w-full items-start gap-3 text-left"
                >
                  <div className="flex-1">
                    <p className="text-xs font-semibold tracking-wide text-mist-500 uppercase">
                      {job.start} — {job.end}
                    </p>
                    <h3 className="mt-1 font-semibold text-mist-100">
                      {job.role} · <span className="text-gold-300">{job.company}</span>
                    </h3>
                    <p className="mt-1 text-sm">{job.summary}</p>
                  </div>
                  <ChevronIcon
                    className={`mt-1 size-5 shrink-0 text-mist-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`job-${job.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-sm text-mist-400 italic">{job.context}</p>
                      <ul className="marker:text-gold-500 mt-3 list-disc space-y-2 pl-5 text-sm">
                        {job.highlights.map((h) => (
                          <li key={h.slice(0, 32)}>{h}</li>
                        ))}
                      </ul>
                      {job.href && (
                        <a
                          href={job.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gold-300 mt-3 inline-flex items-center gap-1 text-sm font-medium hover:underline"
                        >
                          Visit {new URL(job.href).hostname.replace('www.', '')}
                          <ArrowUpRightIcon className="size-4" />
                        </a>
                      )}
                      <Tags items={job.tech} label={`Technologies used at ${job.company}`} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
