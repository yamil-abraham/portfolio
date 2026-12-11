import { profile } from '@/content/profile'
import { AvatarPlayground } from './AvatarPlayground'
import { CommandPaletteHint } from './CommandPalette'
import { SectionNav } from './SectionNav'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons'

export function Intro() {
  return (
    <header className="pt-16 lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:w-[46%] lg:flex-col lg:justify-between lg:py-20">
      <div>
        <AvatarPlayground />
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-mist-100 sm:text-5xl">
          {profile.name}
        </h1>
        <p className="text-gold-400 mt-3 text-lg font-medium sm:text-xl">
          {profile.role} <span className="text-mist-400">· {profile.focus}</span>
        </p>
        <p className="mt-4 max-w-sm leading-normal">{profile.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="bg-gold-400 text-ink-950 hover:bg-gold-300 rounded-full px-5 py-2 text-sm font-semibold transition"
          >
            Work with me
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:border-gold-400 hover:text-gold-300 inline-flex items-center gap-1.5 rounded-full border border-mist-500/40 px-5 py-2 text-sm font-semibold text-mist-100 transition"
          >
            <DownloadIcon className="size-4" /> Download CV
          </a>
        </div>
        <p className="mt-4 flex items-center gap-2 text-xs text-mist-400">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          Open to new roles and freelance projects · {profile.location}
        </p>

        <SectionNav />
      </div>

      <ul className="mt-8 flex items-center gap-5" aria-label="Social links">
        <li>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-mist-400 transition hover:text-mist-100"
          >
            <span className="sr-only">GitHub</span>
            <GitHubIcon className="size-6" />
          </a>
        </li>
        <li>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-mist-400 transition hover:text-mist-100"
          >
            <span className="sr-only">LinkedIn</span>
            <LinkedInIcon className="size-6" />
          </a>
        </li>
        <li>
          <a
            href={`mailto:${profile.email}`}
            className="block text-mist-400 transition hover:text-mist-100"
          >
            <span className="sr-only">Email</span>
            <MailIcon className="size-6" />
          </a>
        </li>
        <li className="ml-2">
          <CommandPaletteHint />
        </li>
      </ul>
    </header>
  )
}
