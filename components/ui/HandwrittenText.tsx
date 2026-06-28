'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface HandwrittenTextProps {
  children: React.ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  underline?: boolean
  underlineColor?: string
  className?: string
}

export default function HandwrittenText({
  children,
  as: Tag = 'h2',
  underline = true,
  underlineColor = 'var(--color-red-pen)',
  className = '',
}: HandwrittenTextProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Tag className="font-handwritten" style={{ color: 'var(--color-ink)' }}>
          {children}
        </Tag>
      </motion.div>

      {underline && (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 12"
          className="absolute -bottom-3 left-0 w-full"
          style={{ height: 12, overflow: 'visible' }}
          preserveAspectRatio="none"
        >
          <motion.path
            d="M2,8 C40,2 80,12 120,6 C160,0 190,10 198,7"
            stroke={underlineColor}
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 0.85 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
          />
        </svg>
      )}
    </div>
  )
}
