'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import TapeStrip from './TapeStrip'
import { useAppStore } from '@/store/useAppStore'

interface ScrapbookCardProps {
  title: string
  description: string
  emoji?: string
  href: string
  rotate?: number
  delay?: number
  accent?: string
}

export default function ScrapbookCard({
  title,
  description,
  emoji = '✦',
  href,
  rotate = 0,
  delay = 0,
  accent = 'var(--color-blue-ink)',
}: ScrapbookCardProps) {
  const { setCursorVariant } = useAppStore()

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: rotate - 8 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative"
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
    >
      <Link href={href} className="block focus-visible:outline-none" tabIndex={0}>
        <motion.div
          whileHover={{ scale: 1.04, rotate: 0, y: -10 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="relative overflow-visible"
          style={{
            background: 'var(--color-paper-white)',
            border: '1px solid rgba(26,18,6,0.1)',
            boxShadow: '4px 6px 20px rgba(26,18,6,0.16), 1px 2px 6px rgba(26,18,6,0.08)',
            borderRadius: '3px',
          }}
        >
          {/* Tape strips at top corners */}
          <TapeStrip position="top-left"  />
          <TapeStrip position="top-right" />

          {/* Accent color strip at top */}
          <div style={{ height: 4, background: accent, borderRadius: '3px 3px 0 0', opacity: 0.85 }} />

          {/* Card content */}
          <div className="px-7 pt-8 pb-8 space-y-3">
            <div className="text-3xl mb-3" aria-hidden="true">{emoji}</div>
            <h3
              className="font-display text-xl font-bold leading-tight"
              style={{ color: 'var(--color-ink)' }}
            >
              {title}
            </h3>
            <p
              className="font-body text-sm leading-relaxed"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              {description}
            </p>

            {/* Arrow link in accent color */}
            <span
              className="inline-block font-mono text-xs uppercase tracking-widest mt-3 transition-colors duration-300"
              style={{ color: accent, fontSize: '0.65rem', letterSpacing: '0.2em' }}
            >
              Explore →
            </span>
          </div>

          {/* Hand-drawn corner fold */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 pointer-events-none"
            style={{
              width: 28, height: 28,
              background: `linear-gradient(225deg, ${accent}25 50%, transparent 50%)`,
            }}
          />
        </motion.div>
      </Link>
    </motion.div>
  )
}
