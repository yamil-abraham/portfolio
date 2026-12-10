import { certifications, education, profile, skills } from '@/content/profile'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-16 lg:scroll-mt-24">
      <SectionHeading id="skills">Skills</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group} className="border-ink-700 bg-ink-900/60 rounded-xl border p-4">
            <h3 className="text-sm font-semibold text-mist-100">{s.group}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist-400">{s.items.join(' · ')}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-mist-500 uppercase">
            Education
          </h3>
          <ul className="mt-3 space-y-3">
            {education.map((e) => (
              <li key={e.school}>
                <p className="font-medium text-mist-100">{e.degree}</p>
                <p className="text-sm text-mist-400">
                  {e.school} · {e.years}
                </p>
              </li>
            ))}
          </ul>
          <h3 className="mt-6 text-xs font-semibold tracking-widest text-mist-500 uppercase">
            Languages
          </h3>
          <p className="mt-2 text-sm">{profile.languages.join(' · ')}</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-mist-500 uppercase">
            Certifications
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
