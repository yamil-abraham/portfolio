'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '@/content/profile'

// ⌘K / Ctrl+K palette: jump to a section, copy the email, download the CV, or
// send any other text to the chat assistant.

export const ASK_EVENT = 'portfolio:ask'
export const OPEN_PALETTE_EVENT = 'portfolio:open-palette'

type Command = { id: string; label: string; hint: string; keywords: string; run: () => void }

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const restoreFocus = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setActive(0)
    restoreFocus.current?.focus()
  }, [])

  const commands = useMemo<Command[]>(() => {
    const sections: [string, string][] = [
      ['ask', 'Ask the AI assistant'],
      ['about', 'About'],
      ['experience', 'Experience'],
      ['projects', 'Projects'],
      ['skills', 'Skills & education'],
      ['contact', 'Contact'],
    ]
    return [
      ...sections.map(([id, label]) => ({
        id: `go-${id}`,
        label,
        hint: 'Go to',
        keywords: `${id} ${label} section`,
        run: () => goTo(id),
      })),
      {
        id: 'copy-email',
        label: 'Copy email address',
        hint: 'Action',
        keywords: 'email mail copy contact',
        run: () => {
          navigator.clipboard?.writeText(profile.email).then(
            () => setToast('Email copied to the clipboard'),
            () => setToast(profile.email),
          )
        },
      },
      {
        id: 'cv',
        label: 'Download CV',
        hint: 'Action',
        keywords: 'resume cv pdf download',
        run: () => window.open(profile.resumeUrl, '_blank', 'noopener'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        hint: 'Link',
        keywords: 'linkedin social profile',
        run: () => window.open(profile.links.linkedin, '_blank', 'noopener'),
      },
      {
        id: 'github',
        label: 'Open GitHub',
        hint: 'Link',
        keywords: 'github code repos social',
        run: () => window.open(profile.links.github, '_blank', 'noopener'),
      },
    ]
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const matches = q
      ? commands.filter((c) =>
          q.split(/\s+/).every((w) => `${c.label} ${c.keywords}`.toLowerCase().includes(w)),
        )
      : commands
    if (!q) return matches
    const askCommand: Command = {
      id: 'ask-ai',
      label: `Ask the assistant: “${query.trim()}”`,
      hint: 'AI',
      keywords: '',
      run: () => {
        goTo('ask')
        window.dispatchEvent(new CustomEvent(ASK_EVENT, { detail: query.trim() }))
      },
    }
    // When nothing matches, the question goes to the assistant first.
    return matches.length ? [...matches, askCommand] : [askCommand]
  }, [commands, query])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) return close()
        restoreFocus.current = document.activeElement as HTMLElement | null
        setOpen(true)
      }
    }
    function onOpen() {
      restoreFocus.current = document.activeElement as HTMLElement | null
      setOpen(true)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen)
    }
  }, [open, close])

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus())
  }, [open])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(t)
  }, [toast])

  function run(command: Command | undefined) {
    if (!command) return
    setOpen(false)
    setQuery('')
    setActive(0)
    command.run()
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="bg-ink-950/70 fixed inset-0 z-50 flex items-start justify-center px-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="border-ink-600 bg-ink-900 w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
              onKeyDown={(e) => {
                if (e.key === 'Escape') close()
                else if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setActive((a) => (a + 1) % results.length)
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setActive((a) => (a - 1 + results.length) % results.length)
                } else if (e.key === 'Enter') {
                  e.preventDefault()
                  run(results[active])
                } else if (e.key === 'Tab') e.preventDefault()
              }}
            >
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActive(0)
                }}
                maxLength={300}
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-results"
                aria-activedescendant={
                  results[active] ? `palette-${results[active].id}` : undefined
                }
                aria-label="Type a command or ask a question"
                placeholder="Type a command or ask anything about Yamil…"
                className="border-ink-700 w-full border-b bg-transparent px-4 py-3.5 text-sm text-mist-100 placeholder:text-mist-500 focus:outline-none"
              />
              <ul id="palette-results" role="listbox" className="max-h-80 overflow-y-auto p-2">
                {results.map((c, i) => (
                  <li
                    key={c.id}
                    id={`palette-${c.id}`}
                    role="option"
                    aria-selected={i === active}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => run(c)}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm ${
                      i === active ? 'bg-ink-700 text-mist-100' : 'text-mist-300'
                    }`}
                  >
                    <span className="truncate">{c.label}</span>
                    <span
                      className={`shrink-0 text-[11px] ${c.hint === 'AI' ? 'text-gold-300' : 'text-mist-500'}`}
                    >
                      {c.hint}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="border-ink-700 flex gap-4 border-t px-4 py-2 text-[11px] text-mist-500">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="border-ink-600 bg-ink-800 fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border px-4 py-2 text-sm text-mist-100 shadow-lg"
          >
            {toast}
          </motion.p>
        )}
      </AnimatePresence>
    </>
  )
}

/** Small button that opens the palette, for people who don't know the shortcut. */
export function CommandPaletteHint() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
      className="border-ink-700 hover:border-gold-400 hover:text-gold-300 hidden items-center gap-2 rounded-full border px-3 py-1 text-xs text-mist-400 transition lg:inline-flex"
    >
      <kbd className="font-sans">⌘K</kbd>
      <span>Quick actions</span>
    </button>
  )
}
