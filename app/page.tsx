import { About } from '@/components/About'
import { AskMe } from '@/components/AskMe'
import { CommandPalette } from '@/components/CommandPalette'
import { Contact } from '@/components/Contact'
import { Experience } from '@/components/Experience'
import { Intro } from '@/components/Intro'
import { KonamiEgg } from '@/components/KonamiEgg'
import { Projects } from '@/components/Projects'
import { Reveal } from '@/components/Reveal'
import { Skills } from '@/components/Skills'
import { Spotlight } from '@/components/Spotlight'
import { profile } from '@/content/profile'

export default function Home() {
  return (
    <>
      <Spotlight />
      <CommandPalette />
      <KonamiEgg />
      <a
        href="#main"
        className="focus:bg-gold-400 focus:text-ink-950 sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div className="relative z-10 mx-auto max-w-screen-xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-16 lg:px-20">
        <Intro />
        <main id="main" className="space-y-24 pt-16 pb-16 lg:w-[54%] lg:space-y-28 lg:py-20">
          <AskMe />
          <Reveal>
            <About />
          </Reveal>
          <Reveal>
            <Experience />
          </Reveal>
          <Reveal>
            <Projects />
          </Reveal>
          <Reveal>
            <Skills />
          </Reveal>
          <Reveal>
            <Contact />
          </Reveal>
          <footer className="max-w-md text-xs text-mist-500">
            Designed and built by {profile.name} with Next.js, Tailwind CSS and Motion, deployed on
            Vercel. The assistant runs on an open-weight model served by Groq.
          </footer>
        </main>
      </div>
    </>
  )
}
