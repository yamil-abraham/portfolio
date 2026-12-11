'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'

/** The 3D avatar. Drag it around: it springs back. */
export function Avatar() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="relative size-28 shrink-0 cursor-grab touch-none active:cursor-grabbing"
      drag={!reduce}
      dragSnapToOrigin
      dragElastic={0.6}
      whileHover={reduce ? undefined : { rotate: -4, scale: 1.04 }}
      whileDrag={{ scale: 1.1, rotate: 8 }}
      title="Drag me"
    >
      <div
        className="bg-violet-glow/30 absolute inset-2 rounded-full blur-2xl"
        aria-hidden="true"
      />
      <Image
        src="/images/avatar.png"
        alt="3D avatar of Yamil working on a laptop"
        width={383}
        height={575}
        priority
        sizes="112px"
        draggable={false}
        className="relative h-full w-full object-contain object-top select-none"
      />
    </motion.div>
  )
}
