import { Fragment } from 'react'

// Minimal, safe Markdown subset for chat answers: paragraphs, "- " bullets,
// **bold** and [links](url). No HTML is ever injected.
const INLINE =
  /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|#(?:experience|projects|skills|contact|about|education)\b)/g

function inline(text: string) {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const inner = part.slice(2, -2)
      // A section anchor wrapped in bold is still a link.
      if (/^#(experience|projects|skills|contact|about|education)$/.test(inner))
        return <Fragment key={i}>{inline(inner)}</Fragment>
      return (
        <strong key={i} className="font-semibold text-mist-100">
          {inner}
        </strong>
      )
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) {
      const [, label, href] = link
      const safe = /^(https?:\/\/|mailto:|#)/.test(href)
      if (!safe) return <Fragment key={i}>{label}</Fragment>
      const external = href.startsWith('http')
      return (
        <a
          key={i}
          href={href}
          className="text-gold-300 font-medium underline-offset-2 hover:underline"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {label}
        </a>
      )
    }
    if (/^#(experience|projects|skills|contact|about|education)$/.test(part)) {
      const label = part.slice(1)
      return (
        <a
          key={i}
          href={part}
          className="text-gold-300 font-medium underline-offset-2 hover:underline"
        >
          {label.charAt(0).toUpperCase() + label.slice(1)}
        </a>
      )
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

export function RichText({ text: raw }: { text: string }) {
  // Models sometimes wrap section anchors in brackets: "[#projects]".
  const text = raw.replace(/\[(#(?:experience|projects|skills|contact|about|education))\]/g, '$1')
  const blocks: React.ReactNode[] = []
  let bullets: string[] = []
  const flush = () => {
    if (bullets.length) {
      blocks.push(
        <ul key={`ul-${blocks.length}`} className="marker:text-gold-500 list-disc space-y-1 pl-5">
          {bullets.map((b, i) => (
            <li key={i}>{inline(b)}</li>
          ))}
        </ul>,
      )
      bullets = []
    }
  }
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    const bullet = line.match(/^[-*•]\s+(.*)$/)
    if (bullet) {
      bullets.push(bullet[1])
      continue
    }
    flush()
    if (line) blocks.push(<p key={`p-${blocks.length}`}>{inline(line.replace(/^#+\s*/, ''))}</p>)
  }
  flush()
  return <div className="space-y-2">{blocks}</div>
}
