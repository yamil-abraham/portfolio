import type { Metadata } from 'next'
import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArchitectureDiagram, Pipeline } from '@/components/case-study/ArchitectureDiagram'
import { ArrowUpRightIcon } from '@/components/icons'
import { Spotlight } from '@/components/Spotlight'
import { Tags } from '@/components/Tags'
import { caseStudies, caseStudyIds } from '@/content/case-studies'
import { profile, projects } from '@/content/profile'

export function generateStaticParams() {
  return caseStudyIds.map((id) => ({ id }))
}

function load(id: string) {
  const project = projects.find((p) => p.id === id)
  const study = caseStudies[id]
  return project && study ? { project, study } : null
}

export async function generateMetadata({ params }: PageProps<'/projects/[id]'>): Promise<Metadata> {
  const found = load((await params).id)
  if (!found) return {}
  const title = `${found.project.name} case study · ${profile.name}`
  const description = found.study.headline + '. ' + found.project.solution
  return {
    title,
    description,
    alternates: { canonical: `/projects/${found.project.id}` },
    openGraph: { type: 'article', title, description },
    twitter: { card: 'summary_large_image', title, description },
  }
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-5 text-sm font-bold tracking-widest text-mist-100 uppercase">{title}</h2>
      {children}
    </section>
  )
}

export default async function CaseStudyPage({ params }: PageProps<'/projects/[id]'>) {
  const found = load((await params).id)
  if (!found) notFound()
  const { project, study } = found

  return (
    <>
      <Spotlight />
      <main
        id="main"
        className="relative z-10 mx-auto max-w-3xl px-6 pt-10 pb-24 md:px-12 lg:pt-16"
      >
        <Link
          href="/#projects"
          className="hover:text-gold-300 inline-flex items-center gap-1 text-sm font-medium text-mist-400 transition"
        >
          <span aria-hidden="true">←</span> All projects
        </Link>

        <header className="mt-8">
          <p className="text-gold-300 text-xs font-semibold tracking-widest uppercase">
            Case study · {project.org} · {project.year}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-mist-100 sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-3 text-xl text-mist-100/90">{study.headline}</p>
          <p className="mt-5 max-w-2xl">{study.intro}</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {study.facts.map((f) => (
              <div key={f.label} className="border-ink-700 border-l pl-3">
                <dt className="text-[11px] font-semibold tracking-widest text-mist-500 uppercase">
                  {f.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-mist-100">{f.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {project.image && (
          <ViewTransition name={`project-image-${project.id}`} share="morph" default="none">
            <div className="border-ink-700 relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border">
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                fill
                priority
                sizes="(min-width: 768px) 720px, 100vw"
                className="object-cover"
              />
            </div>
          </ViewTransition>
        )}

        {project.links && (
          <div className="mt-4 flex flex-wrap gap-4">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-300 inline-flex items-center gap-1 text-sm font-medium hover:underline"
              >
                {l.label}
                <ArrowUpRightIcon className="size-4" />
              </a>
            ))}
          </div>
        )}

        <Section title="The problem">
          <div className="space-y-4">
            {study.problem.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Section>

        <Section title="The approach">
          <ol className="grid gap-3 sm:grid-cols-3">
            {study.approach.map((a, i) => (
              <li key={a.title} className="border-ink-700 bg-ink-900/60 rounded-xl border p-4">
                <p className="text-gold-300 font-mono text-xs">0{i + 1}</p>
                <p className="mt-1 font-semibold text-mist-100">{a.title}</p>
                <p className="mt-2 text-sm">{a.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Architecture">
          <ArchitectureDiagram architecture={study.architecture} />
        </Section>

        {study.pipeline && (
          <Section title={study.pipeline.title}>
            <Pipeline pipeline={study.pipeline} />
          </Section>
        )}

        <Section title="Key decisions">
          <div className="grid gap-3 sm:grid-cols-2">
            {study.decisions.map((d) => (
              <article key={d.title} className="border-ink-700 bg-ink-900/60 rounded-xl border p-4">
                <h3 className="font-semibold text-mist-100">{d.title}</h3>
                <p className="mt-2 text-sm">{d.body}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="My role">
          <div className="grid gap-8 sm:grid-cols-2">
            {(
              [
                [study.role.labels?.[0] ?? 'Led', study.role.led],
                [study.role.labels?.[1] ?? 'Built hands-on', study.role.built],
              ] as const
            ).map(([label, items]) => (
              <div key={label}>
                <h3 className="text-gold-300 text-sm font-semibold">{label}</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="text-gold-400">
                        ▹
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Tags items={project.tech} label={`Technologies used in ${project.name}`} />
        </Section>

        <Section title="Results">
          <dl
            className={`grid grid-cols-2 gap-3 ${study.results.length % 3 === 0 ? 'sm:grid-cols-3' : ''}`}
          >
            {study.results.map((r) => (
              <div
                key={r.label}
                className="border-ink-700 bg-ink-900/60 flex flex-col-reverse rounded-xl border p-4"
              >
                <dt className="mt-1 text-xs text-mist-400">{r.label}</dt>
                <dd className="text-gold-300 text-3xl font-bold">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="What I learned">
          <blockquote className="border-gold-400 border-l-2 pl-4 text-lg text-mist-100/90">
            {study.learned}
          </blockquote>
        </Section>

        <aside className="border-ink-700 bg-ink-900/60 mt-16 rounded-2xl border p-6 text-center">
          <p className="text-lg font-semibold text-mist-100">Building something similar?</p>
          <p className="mt-1 text-sm">I’m open to new roles and freelance projects.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link
              href="/#contact"
              className="bg-gold-400 text-ink-950 hover:bg-gold-300 rounded-full px-5 py-2 text-sm font-semibold transition"
            >
              Get in touch
            </Link>
            <Link
              href="/#projects"
              className="border-ink-600 hover:border-gold-400 rounded-full border px-5 py-2 text-sm font-semibold text-mist-100 transition"
            >
              More projects
            </Link>
          </div>
        </aside>
      </main>
    </>
  )
}
