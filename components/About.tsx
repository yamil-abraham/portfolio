import { profile } from '@/content/profile'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-16 lg:scroll-mt-24">
      <SectionHeading id="about">About</SectionHeading>
      <div className="space-y-4">
        {profile.about.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {profile.stats.map((s) => (
          <div key={s.label} className="border-ink-700 bg-ink-900/60 rounded-xl border p-4">
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-2xl font-bold text-mist-100">{s.value}</dd>
            <dd className="mt-1 text-xs leading-snug text-mist-400">{s.label}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 text-xs font-semibold tracking-widest text-mist-500 uppercase">
        Built AI for teams at
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold text-mist-300">
        {profile.clients.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  )
}
