'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import TornPaperEdge from '@/components/scrapbook/TornPaperEdge'
import { useAppStore } from '@/store/useAppStore'

const NAV = [
  { href: '/chat',      label: 'Talk',       color: 'rgba(249,199,132,0.6)', rotate: -2 },
  { href: '/reset',     label: 'Reset',      color: 'rgba(158,223,176,0.6)', rotate:  1 },
  { href: '/workshops', label: 'Workshops',  color: 'rgba(168,204,232,0.6)', rotate: -1 },
  { href: '/sessions',  label: 'Sessions',   color: 'rgba(196,184,232,0.6)', rotate:  2 },
]

function PaperAirplane() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} aria-hidden="true" className="absolute top-16 right-12 pointer-events-none overflow-hidden w-48 h-12">
      <motion.div
        initial={{ x: -220, y: 24, opacity: 0 }}
        animate={inView ? { x: 220, y: -8, opacity: [0, 1, 1, 0] } : {}}
        transition={{ duration: 2.4, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <svg width="36" height="28" viewBox="0 0 36 28">
          <path
            d="M2,14 L34,2 L24,28 L18,18 Z M18,18 L24,12"
            stroke="rgba(253,251,244,0.5)"
            strokeWidth="1.5"
            fill="rgba(253,251,244,0.1)"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  )
}

export default function HomeFooter() {
  const { setCursorVariant } = useAppStore()

  return (
    <footer
      className="relative"
      style={{ background: 'var(--color-ink)' }}
      aria-label="Site footer"
    >
      {/* Torn paper top edge */}
      <TornPaperEdge position="top" color="var(--color-paper)" />
      <PaperAirplane />

      {/* Paper grain on dark bg */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, rgba(253,251,244,0.025) 27px, rgba(253,251,244,0.025) 28px)',
          mixBlendMode: 'overlay',
        }}
      />

      <div
        className="relative pt-24 pb-16 px-4"
        style={{ zIndex: 1 }}
      >
        <div className="max-w-5xl mx-auto">
          {/* Logo */}
          <div className="mb-12">
            <span
              className="font-handwritten font-bold"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-paper-white)' }}
            >
              Empathway
            </span>
            <svg aria-hidden="true" viewBox="0 0 180 10" className="w-40 -mt-1" style={{ height: 10 }}>
              <path d="M2,7 C40,2 100,10 178,5" stroke="var(--color-red-pen)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            </svg>
            <p className="font-serif italic mt-3" style={{ color: 'rgba(253,251,244,0.5)', fontSize: '1rem' }}>
              A space to feel, heal, and find your way back.
            </p>
          </div>

          {/* Sticky note nav links */}
          <div className="flex flex-wrap gap-4 mb-12">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-5 py-3 font-handwritten text-base transition-all duration-300 focus-visible:outline-none"
                style={{
                  background: item.color,
                  color: 'var(--color-ink)',
                  borderRadius: '2px',
                  transform: `rotate(${item.rotate}deg)`,
                  boxShadow: '2px 3px 10px rgba(0,0,0,0.3)',
                  fontSize: '1.1rem',
                }}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Bottom row */}
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8"
            style={{ borderTop: '1px solid rgba(253,251,244,0.08)' }}
          >
            <p className="font-mono text-xs" style={{ color: 'rgba(253,251,244,0.35)', letterSpacing: '0.08em' }}>
              © 2026 Empathway · saieeshwar03@gmail.com
            </p>
            <p className="font-handwritten text-base" style={{ color: 'rgba(253,251,244,0.4)' }}>
              Made with care ♡
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
