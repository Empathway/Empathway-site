'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WORKSHOPS, CATEGORIES, type WorkshopCategory } from '@/lib/workshops-data'
import TapeStrip from '@/components/scrapbook/TapeStrip'
import { useAppStore } from '@/store/useAppStore'

function WorkshopCard({ workshop }: { workshop: typeof WORKSHOPS[0] }) {
  const [expanded, setExpanded] = useState(false)
  const { setCursorVariant } = useAppStore()

  const CATEGORY_COLORS: Record<WorkshopCategory, string> = {
    anxiety:       'var(--color-red-pen)',
    grief:         'var(--color-washi-lavender)',
    identity:      'var(--color-blue-ink)',
    relationships: 'var(--color-washi-mint)',
    burnout:       'var(--color-pencil)',
    mindfulness:   '#2A8A5A',
  }

  const color = CATEGORY_COLORS[workshop.category]

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative break-inside-avoid mb-6"
      style={{ transform: `rotate(${(parseInt(workshop.id.slice(1)) % 3 - 1) * 1.5}deg)` }}
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
    >
      {/* Pin graphic */}
      <div
        aria-hidden="true"
        className="absolute z-20 left-1/2 -top-4"
        style={{
          transform: 'translateX(-50%)',
          width: 14, height: 14, borderRadius: '50%',
          background: color,
          boxShadow: `0 2px 6px rgba(26,18,6,0.25)`,
          border: '2px solid rgba(255,255,255,0.4)',
        }}
      />

      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-red-pen)]"
        aria-expanded={expanded}
        style={{
          background: 'var(--color-paper-white)',
          border: `1px solid rgba(26,18,6,0.1)`,
          borderTop: `3px solid ${color}`,
          boxShadow: expanded
            ? '4px 8px 24px rgba(26,18,6,0.2)'
            : '2px 4px 14px rgba(26,18,6,0.12)',
          borderRadius: '3px',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <div className="relative h-3" />
        <TapeStrip position="top-center" tilt={-3} />

        <div className="px-6 pt-5 pb-5 space-y-3">
          {workshop.featured && (
            <span
              className="inline-block font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-sm mb-1"
              style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}
            >
              Featured
            </span>
          )}

          <div className="flex items-start justify-between gap-3">
            <h2 className="font-display text-base font-semibold leading-snug" style={{ color: 'var(--color-ink)' }}>
              {workshop.title}
            </h2>
            <span
              className="flex-shrink-0 font-mono text-[10px] uppercase px-2 py-1 rounded-sm"
              style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}
            >
              {workshop.category}
            </span>
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35 }}
                style={{ overflow: 'hidden' }}
              >
                <p className="font-body text-sm leading-relaxed pb-3" style={{ color: 'var(--color-ink-muted)' }}>
                  {workshop.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pb-2">
                  {workshop.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[9px] px-2 py-0.5 rounded-sm"
                      style={{ background: 'rgba(26,18,6,0.06)', color: 'var(--color-ink-muted)', border: '1px solid rgba(26,18,6,0.08)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="space-y-0.5">
              <p className="font-mono text-[10px]" style={{ color: 'var(--color-pencil)', opacity: 0.8 }}>
                {workshop.date} · {workshop.duration}
              </p>
              <p className="font-mono text-[10px]" style={{ color }}>
                {workshop.spots} spots left
              </p>
            </div>
            <span className="font-handwritten text-sm" style={{ color }}>
              {expanded ? '← Close' : 'Read more →'}
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  )
}

export default function WorkshopsPage() {
  const [activeCategory, setActiveCategory] = useState<WorkshopCategory | 'all'>('all')
  const { setCursorVariant } = useAppStore()

  const visible = WORKSHOPS.filter(
    (w) => activeCategory === 'all' || w.category === activeCategory,
  )

  return (
    <div
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: 'var(--color-paper)' }}
    >
      {/* Left margin line */}
      <div
        aria-hidden="true"
        className="fixed top-0 bottom-0 pointer-events-none hidden lg:block"
        style={{ left: '6%', width: 1, background: 'rgba(200,55,60,0.18)', zIndex: 0 }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 space-y-3">
          <p className="font-mono text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--color-blue-ink)', opacity: 0.7 }}>
            Community · Workshops
          </p>
          <h1
            className="font-handwritten font-bold"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--color-ink)' }}
          >
            The bulletin board
          </h1>
          {/* Red pen underline */}
          <svg viewBox="0 0 220 10" style={{ width: 220, height: 10 }} aria-hidden="true">
            <path d="M2,7 C55,2 130,10 218,5" stroke="var(--color-red-pen)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </svg>
          <p className="font-body" style={{ color: 'var(--color-ink-muted)', maxWidth: 480 }}>
            Facilitated workshops on the stuff that actually matters. Real conversations, real people.
          </p>
        </div>

        {/* Category filters — washi tape tabs */}
        <div className="flex flex-wrap gap-3 mb-12" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat, i) => {
            const isActive = activeCategory === cat.value
            const WASHI = ['rgba(249,199,132,0.7)', 'rgba(168,204,232,0.7)', 'rgba(158,223,176,0.7)', 'rgba(196,184,232,0.7)', 'rgba(255,179,198,0.7)', 'rgba(249,199,132,0.55)', 'rgba(168,204,232,0.55)']
            return (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
                className="px-5 py-2 font-handwritten text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-red-pen)]"
                style={{
                  background: isActive ? WASHI[i % WASHI.length] : 'rgba(26,18,6,0.05)',
                  border: isActive ? `1px solid ${WASHI[i % WASHI.length]}` : '1px solid rgba(26,18,6,0.1)',
                  color: 'var(--color-ink)',
                  borderRadius: '2px',
                  transform: `rotate(${(i % 3 - 1) * 1}deg)`,
                  boxShadow: isActive ? '2px 3px 8px rgba(26,18,6,0.12)' : 'none',
                  fontSize: '1rem',
                }}
                aria-pressed={isActive}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Workshop masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8">
          <AnimatePresence>
            {visible.map((w) => (
              <WorkshopCard key={w.id} workshop={w} />
            ))}
          </AnimatePresence>
        </div>

        {visible.length === 0 && (
          <p className="text-center font-handwritten text-xl py-24" style={{ color: 'var(--color-ink-muted)', opacity: 0.5 }}>
            No workshops in this category yet — check back soon.
          </p>
        )}
      </div>
    </div>
  )
}
