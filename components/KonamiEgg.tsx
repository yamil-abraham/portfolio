'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

// ↑ ↑ ↓ ↓ ← → ← → B A shows confetti and a small "achievement". The hint is
// only in the browser console, for the curious developers who open it.

const CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

const COLORS = ['#e2b65c', '#f0cf86', '#8b7bf0', '#5eead4', '#e7ecf5']

type Piece = {
  id: number
  x: number
  delay: number
  duration: number
  rotate: number
  color: string
  size: number
}

function makePieces(): Piece[] {
  return Array.from({ length: 70 }, (_, id) => ({
    id,
    x: Math.random() * 100,
    delay: Math.random() * 0.4,
    duration: 1.8 + Math.random() * 1.4,
    rotate: Math.random() * 720 - 360,
    color: COLORS[id % COLORS.length],
    size: 6 + Math.random() * 6,
  }))
}

export function KonamiEgg() {
  const reduce = useReducedMotion()
  const [pieces, setPieces] = useState<Piece[] | null>(null)

  useEffect(() => {
    console.log(
      '%cHey, fellow developer 👋%c\nThanks for looking under the hood. Try ↑ ↑ ↓ ↓ ← → ← → B A on the page.\nOr skip the games: yamilabraham.com/#contact',
      'font-size:14px;font-weight:700;color:#e2b65c',
      'font-size:12px;color:#8a96ad',
    )
    let progress = 0
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      progress = key === CODE[progress] ? progress + 1 : key === CODE[0] ? 1 : 0
      if (progress === CODE.length) {
        progress = 0
        setPieces(makePieces())
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!pieces) return
    const t = setTimeout(() => setPieces(null), 7000)
    return () => clearTimeout(t)
  }, [pieces])

  return (
    <AnimatePresence>
      {pieces && (
        <motion.div
          key="egg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {!reduce &&
            pieces.map((p) => (
              <motion.span
                key={p.id}
                className="absolute top-0 rounded-sm"
                style={{
                  left: `${p.x}%`,
                  width: p.size,
                  height: p.size * 0.5,
                  backgroundColor: p.color,
                }}
                initial={{ y: -20, rotate: 0, opacity: 1 }}
                animate={{ y: '105vh', rotate: p.rotate, opacity: [1, 1, 0.6] }}
                transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
              />
            ))}
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="border-gold-500/50 bg-ink-800 pointer-events-auto absolute bottom-8 left-1/2 w-[min(92vw,22rem)] -translate-x-1/2 rounded-2xl border p-4 text-center shadow-2xl"
          >
            <p className="text-gold-300 text-xs font-semibold tracking-widest uppercase">
              Achievement unlocked
            </p>
            <p className="mt-1 font-semibold text-mist-100">Curious engineer 🏆</p>
            <p className="mt-1 text-sm text-mist-300">
              You read the console and typed the code. That’s the kind of person I like to work
              with.
            </p>
            <a
              href="#contact"
              onClick={() => setPieces(null)}
              className="bg-gold-400 text-ink-950 hover:bg-gold-300 mt-3 inline-block rounded-full px-4 py-1.5 text-sm font-semibold transition"
            >
              Let’s build something →
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
