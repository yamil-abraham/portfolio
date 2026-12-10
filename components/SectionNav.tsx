'use client'

import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'ask', label: 'Ask me' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export function SectionNav() {
  const [active, setActive] = useState('ask')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="mt-14 w-max space-y-1">
        {SECTIONS.map(({ id, label }) => {
          const isActive = active === id
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? 'true' : undefined}
                className="group flex items-center py-2"
              >
                <span
                  className={`mr-4 h-px transition-all motion-reduce:transition-none ${
                    isActive
                      ? 'bg-gold-400 w-16'
                      : 'w-8 bg-mist-500 group-hover:w-16 group-hover:bg-mist-100'
                  }`}
                />
                <span
                  className={`text-xs font-bold tracking-widest uppercase ${
                    isActive ? 'text-mist-100' : 'text-mist-500 group-hover:text-mist-100'
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
