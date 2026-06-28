'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface InkRevealProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  direction?: 'up' | 'left' | 'fade'
  className?: string
}

export default function InkReveal({
  children,
  delay = 0,
  duration = 0.8,
  direction = 'up',
  className = '',
}: InkRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const variants = {
    up: {
      hidden: { opacity: 0, y: 50, clipPath: 'inset(100% 0 0 0)' },
      visible: { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' },
    },
    left: {
      hidden: { opacity: 0, x: -40, clipPath: 'inset(0 100% 0 0)' },
      visible: { opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)' },
    },
    fade: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1 },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={variants[direction]}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
