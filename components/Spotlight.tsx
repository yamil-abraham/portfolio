'use client'

import { useEffect, useRef } from 'react'

/** A soft glow that follows the pointer on large screens. Purely decorative. */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e: PointerEvent) => {
      el.style.setProperty('--x', `${e.clientX}px`)
      el.style.setProperty('--y', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
      style={{
        background:
          'radial-gradient(600px circle at var(--x, 50%) var(--y, 30%), rgba(109, 59, 216, 0.12), transparent 70%)',
      }}
    />
  )
}
