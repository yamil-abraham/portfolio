'use client'

import { useState, ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { caseStudies } from '@/content/case-studies'
import { projects, type Project, type ProjectCategory } from '@/content/profile'
import { SectionHeading } from './SectionHeading'
import { Tags } from './Tags'
import { ArrowUpRightIcon } from './icons'

const FILTERS: ('All' | ProjectCategory)[] = ['All', 'AI & LLMs', 'IoT & Edge', 'Embedded']

function ProjectCard({ project }: { project: Project }) {
  const hasCaseStudy = project.id in caseStudies
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="group border-ink-700 bg-ink-900/60 hover:border-gold-500/40 hover:bg-ink-900 rounded-xl border p-5 transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-mist-500 uppercase">
            {project.org} · {project.year}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-mist-100">{project.name}</h3>
        </div>
        {project.metric && (
          <span className="border-gold-500/40 text-gold-300 shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold">
            {project.metric}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row">
        {project.image && (
          <ViewTransition name={`project-image-${project.id}`} share="morph" default="none">
            <div className="border-ink-700 h-28 w-full shrink-0 overflow-hidden rounded-lg border sm:w-40">
              <Image
                src={project.image}
                alt=""
                width={160}
                height={120}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
          </ViewTransition>
        )}
        <dl className="grid flex-1 gap-2 text-sm">
          <div>
            <dt className="inline font-semibold text-mist-100">Problem. </dt>
            <dd className="inline">{project.problem}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-mist-100">Solution. </dt>
            <dd className="inline">{project.solution}</dd>
          </div>
          <div>
            <dt className="text-gold-300 inline font-semibold">Impact. </dt>
            <dd className="inline">{project.impact}</dd>
          </div>
        </dl>
      </div>

      <Tags items={project.tech} label={`Technologies used in ${project.name}`} />

      {(project.links || hasCaseStudy) && (
        <div className="mt-4 flex flex-wrap gap-4">
          {hasCaseStudy && (
            <Link
              href={`/projects/${project.id}`}
              className="bg-gold-400 text-ink-950 hover:bg-gold-300 inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold transition"
            >
              Read the case study <span aria-hidden="true">→</span>
            </Link>
          )}
          {project.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-300 inline-flex items-center gap-1 text-sm font-medium hover:underline"
            >
              {l.label}
              <ArrowUpRightIcon className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      )}
    </motion.article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [showAll, setShowAll] = useState(false)

  const filtered = projects.filter((p) => filter === 'All' || p.category === filter)
  const visible = filter === 'All' && !showAll ? filtered.filter((p) => p.featured) : filtered
  const hiddenCount = filtered.length - visible.length

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 lg:scroll-mt-24"
    >
      <SectionHeading id="projects">Projects</SectionHeading>

      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === f
                ? 'bg-gold-400 text-ink-950'
                : 'border-ink-700 border text-mist-400 hover:border-mist-500 hover:text-mist-100'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </AnimatePresence>
      </div>

      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="decoration-gold-400 hover:text-gold-300 mt-6 text-sm font-semibold text-mist-100 underline underline-offset-4"
        >
          Show {hiddenCount} more projects
        </button>
      )}
    </section>
  )
}
