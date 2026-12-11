import { experience, projects, type Project } from '@/content/profile'

// The assistant ends each reply with one hidden line:
//   <<<META {"sources": ["project:rankabove"], "followups": ["…", "…"]}>>>
// The client hides it while streaming and, once the reply is complete, turns it
// into source chips, project cards and follow-up questions. Model output is
// untrusted: only ids that exist in the profile and short plain-text questions
// survive.

export const META_OPEN = '<<<META'

export type Source = {
  id: string
  kind: 'experience' | 'project' | 'skills' | 'education'
  label: string
  href: string
  project?: Project
}

export type ChatMeta = { sources: Source[]; followups: string[] }

const SOURCES = new Map<string, Source>([
  ...experience.map((e): [string, Source] => [
    `experience:${e.id}`,
    { id: `experience:${e.id}`, kind: 'experience', label: e.company, href: '#experience' },
  ]),
  ...projects.map((p): [string, Source] => [
    `project:${p.id}`,
    { id: `project:${p.id}`, kind: 'project', label: p.name, href: '#projects', project: p },
  ]),
  ['skills', { id: 'skills', kind: 'skills', label: 'Skills', href: '#skills' }],
  ['education', { id: 'education', kind: 'education', label: 'Education', href: '#skills' }],
])

/** The visible part of a (possibly partial) reply: everything before the metadata. */
export function visibleText(raw: string): string {
  const cut = raw.indexOf('<<<')
  // While streaming, the marker can arrive split across chunks ("…<" then "<<META").
  const text = cut >= 0 ? raw.slice(0, cut) : raw.replace(/<{1,2}$/, '')
  // The model sometimes copies the profile's [source: …] tags into the reply.
  return text.replace(/\s*\[source:[^\]]*\]/g, '').trimEnd()
}

/** Parses and validates the metadata line, or returns null if it is missing or malformed. */
export function parseMeta(raw: string): ChatMeta | null {
  // Greedy up to the last brace, and lenient about the closing >>> (models sometimes write >>).
  const match = raw.match(/<<<META\s*(\{[\s\S]*\})\s*>{0,3}\s*$/)
  if (!match) return null
  let data: unknown
  try {
    data = JSON.parse(match[1])
  } catch {
    return null
  }
  if (!data || typeof data !== 'object') return null
  const { sources, followups } = data as { sources?: unknown; followups?: unknown }

  const ids = Array.isArray(sources) ? sources.filter((s) => typeof s === 'string') : []
  const validSources = [...new Set(ids)]
    .map((id) => SOURCES.get(id))
    .filter((s): s is Source => !!s)
    .slice(0, 4)

  const validFollowups = (Array.isArray(followups) ? followups : [])
    .filter((q): q is string => typeof q === 'string')
    .map((q) => q.replace(/[<>*_`#[\]]/g, '').trim())
    .filter((q) => q.length >= 5 && q.length <= 90)
    .slice(0, 3)

  return { sources: validSources, followups: validFollowups }
}
