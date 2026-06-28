'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface ScrapbookButtonProps {
  href: string
  children: ReactNode
  delay?: number
}

export default function ScrapbookButton({ href, children, delay = 0 }: ScrapbookButtonProps) {
  return (
    <Link href={href} className="relative inline-block focus-visible:outline-none group">
      <motion.span
        className="relative inline-flex items-center gap-2"
        style={{
          fontFamily: 'var(--font-handwritten)',
          fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
          color: 'var(--color-paper-white)',
          padding: '0.85rem 2.2rem',
          cursor: 'pointer',
          userSelect: 'none',
        }}
        whileHover={{ y: -3, transition: { type: 'spring', stiffness: 380, damping: 22 } }}
        whileTap={{ scale: 0.97 }}
      >
        {/* Ink fill */}
        <span
          className="absolute inset-0"
          style={{
            background: 'var(--color-ink)',
            borderRadius: '3px',
            zIndex: 0,
          }}
        />

        {/* Hand-drawn border SVG */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 248 58"
          preserveAspectRatio="none"
          className="absolute"
          style={{
            top: '-5px', left: '-5px',
            width: 'calc(100% + 10px)',
            height: 'calc(100% + 10px)',
            overflow: 'visible', zIndex: 1,
          }}
        >
          <motion.path
            d="M8,5 C45,2 105,7 155,4 C195,2 235,5 240,11 C243,22 242,38 240,50 C210,54 165,56 105,55 C58,54 18,53 6,50 C3,41 3,24 8,5 Z"
            stroke="rgba(26,18,6,0.5)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: delay + 0.3, ease: 'easeOut' }}
          />
          <motion.circle cx="12" cy="8" r="1.5" fill="rgba(26,18,6,0.35)"
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.circle cx="8" cy="14" r="1" fill="rgba(26,18,6,0.25)"
            initial={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.05 }}
          />
        </motion.svg>

        <span className="relative" style={{ zIndex: 2 }}>{children}</span>
      </motion.span>
    </Link>
  )
}
