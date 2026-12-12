'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { CaseStudy } from '@/content/case-studies'

// The architecture as stacked tiers joined by connectors with a dot that
// travels down them, like a request flowing through the system. Built from
// HTML instead of one SVG so the labels stay readable on a phone.

export function ArchitectureDiagram({ architecture }: { architecture: CaseStudy['architecture'] }) {
  const reduce = useReducedMotion()

  return (
    <figure>
      <ol className="border-ink-700 bg-ink-900/40 rounded-2xl border p-4 sm:p-6">
        {architecture.tiers.map((tier, i) => (
          <li key={tier.label}>
            {i > 0 && (
              <div aria-hidden="true" className="flex justify-center py-1">
                <span className="flow-line bg-ink-600 relative block h-8 w-px" />
              </div>
            )}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <p className="mb-2 text-center text-[11px] font-semibold tracking-widest text-mist-500 uppercase">
                {tier.label}
              </p>
              <ul className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {tier.nodes.map((node) => (
                  <li
                    key={node.name}
                    className="border-ink-600 bg-ink-800 hover:border-gold-500/60 min-w-36 flex-1 rounded-xl border px-3 py-2.5 text-center transition sm:max-w-56"
                  >
                    <p className="text-sm font-semibold text-mist-100">{node.name}</p>
                    <p className="mt-0.5 text-xs leading-snug text-mist-400">{node.detail}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-mist-500">{architecture.caption}</figcaption>
    </figure>
  )
}

export function Pipeline({ pipeline }: { pipeline: NonNullable<CaseStudy['pipeline']> }) {
  const reduce = useReducedMotion()

  return (
    <figure>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {pipeline.steps.map((step, i) => (
          <motion.li
            key={step.name}
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, delay: i * 0.07 }}
            className={`relative rounded-xl border p-3 ${
              step.ai ? 'border-gold-500/40 bg-gold-500/5' : 'border-ink-700 bg-ink-900/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-mist-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              {step.ai && (
                <span className="text-gold-300 text-[10px] font-semibold tracking-wider uppercase">
                  LLM
                </span>
              )}
            </div>
            <p className="mt-1 text-sm font-semibold text-mist-100">{step.name}</p>
            <p className="mt-0.5 text-xs leading-snug text-mist-400">{step.detail}</p>
          </motion.li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-mist-500">{pipeline.caption}</figcaption>
    </figure>
  )
}
