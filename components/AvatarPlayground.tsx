'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { Avatar } from './Avatar'

type StickerId = 'headphones' | 'phone'

const STICKERS: {
  id: StickerId
  src: string
  width: number
  height: number
  label: string
  className: string
  rotate: number
}[] = [
  {
    id: 'headphones',
    src: '/images/stickers/headphones.png',
    width: 190,
    height: 216,
    label: 'Headphones sticker',
    className: 'left-32 top-1 w-11',
    rotate: 12,
  },
  {
    id: 'phone',
    src: '/images/stickers/phone.png',
    width: 217,
    height: 115,
    label: 'Phone sticker',
    className: 'left-44 top-14 w-16',
    rotate: -14,
  },
]

const MESSAGES: Record<StickerId, React.ReactNode> = {
  headphones: <>Headphones on. Deep-work mode: shipping LLM features.</>,
  phone: (
    <>
      Ring ring! Want to talk?{' '}
      <a href="#contact" className="text-gold-300 underline underline-offset-2">
        Send me a message
      </a>
    </>
  ),
}

/**
 * The avatar plus two small stickers. Dropping a sticker on the avatar (or
 * tapping it) shows a short speech bubble. Purely decorative fun: the stickers
 * stay inside the header area and never cover the content.
 */
export function AvatarPlayground() {
  const areaRef = useRef<HTMLDivElement>(null)
  const avatarRef = useRef<HTMLDivElement>(null)
  const [message, setMessage] = useState<StickerId | null>(null)

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 5000)
    return () => clearTimeout(timer)
  }, [message])

  return (
    <div ref={areaRef} className="relative h-28 w-full max-w-sm">
      <div ref={avatarRef} className="w-28">
        <Avatar />
      </div>

      {STICKERS.map((s) => (
        <Sticker
          key={s.id}
          sticker={s}
          areaRef={areaRef}
          avatarRef={avatarRef}
          onUse={() => setMessage(s.id)}
        />
      ))}

      <div aria-live="polite" className="pointer-events-none absolute -top-12 left-20 z-20">
        <AnimatePresence>
          {message && (
            <motion.p
              key={message}
              initial={{ opacity: 0, y: 6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
              className="border-ink-600 bg-ink-800 pointer-events-auto w-max max-w-60 rounded-xl rounded-bl-sm border px-3 py-2 text-xs leading-snug text-mist-100 shadow-lg"
            >
              {MESSAGES[message]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Sticker({
  sticker,
  areaRef,
  avatarRef,
  onUse,
}: {
  sticker: (typeof STICKERS)[number]
  areaRef: React.RefObject<HTMLDivElement | null>
  avatarRef: React.RefObject<HTMLDivElement | null>
  onUse: () => void
}) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const dragged = useRef(false)
  const ref = useRef<HTMLButtonElement>(null)

  function backHome() {
    animate(x, 0, { type: 'spring', stiffness: 300, damping: 20 })
    animate(y, 0, { type: 'spring', stiffness: 300, damping: 20 })
  }

  function onDragEnd() {
    const a = ref.current?.getBoundingClientRect()
    const b = avatarRef.current?.getBoundingClientRect()
    if (!a || !b) return
    const overlaps = a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
    if (overlaps) {
      onUse()
      backHome()
    }
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={`${sticker.label}: tap or drop it on the avatar`}
      title="Drag me onto Yamil"
      className={`absolute z-10 cursor-grab touch-none active:cursor-grabbing ${sticker.className}`}
      style={{ x, y, rotate: sticker.rotate }}
      drag={!reduce}
      dragConstraints={areaRef}
      dragElastic={0.2}
      dragMomentum={false}
      whileHover={reduce ? undefined : { scale: 1.12, rotate: sticker.rotate / 2 }}
      whileDrag={{ scale: 1.2, rotate: 0 }}
      onDragStart={() => (dragged.current = true)}
      onDragEnd={onDragEnd}
      onClick={() => {
        // A click right after a drag is the drop itself, not a tap.
        if (dragged.current) {
          dragged.current = false
          return
        }
        onUse()
      }}
    >
      <motion.span
        className="block"
        animate={reduce ? undefined : { y: [0, -4, 0] }}
        transition={{
          duration: 3 + sticker.rotate / 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Image
          src={sticker.src}
          alt=""
          width={sticker.width}
          height={sticker.height}
          sizes="64px"
          draggable={false}
          className="h-auto w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)] select-none"
        />
      </motion.span>
    </motion.button>
  )
}
