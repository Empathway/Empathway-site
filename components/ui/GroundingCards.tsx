'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SENSES = [
  { number: 5, sense: 'See',   prompt: 'Name 5 things you can see right now.',           color: 'var(--color-electric-blue)', icon: '👁' },
  { number: 4, sense: 'Touch', prompt: 'Name 4 things you can physically feel.',         color: 'var(--color-violet)',         icon: '✋' },
  { number: 3, sense: 'Hear',  prompt: 'Name 3 things you can hear around you.',         color: 'var(--color-cyan)',           icon: '👂' },
  { number: 2, sense: 'Smell', prompt: 'Name 2 things you can smell, or remember smelling.', color: 'var(--color-coral)',     icon: '👃' },
  { number: 1, sense: 'Taste', prompt: 'Name 1 thing you can taste right now.',          color: '#88d498',                    icon: '👅' },
]

export default function GroundingCards() {
  const [revealed, setRevealed] = useState<Set<number>>(new Set())

  const toggle = (idx: number) => {
    setRevealed((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) next.delete(idx)
      else next.add(idx)
      return next
    })
  }

  return (
    <div className="space-y-4">
      <p className="font-body text-sm text-center mb-6" style={{ color: 'var(--color-chrome)' }}>
        The 5-4-3-2-1 grounding technique. Tap each card when ready.
      </p>
      {SENSES.map((s, i) => (
        <motion.button
          key={i}
          onClick={() => toggle(i)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="w-full text-left rounded-2xl px-5 py-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2"
          style={{
            background: revealed.has(i)
              ? `linear-gradient(135deg, ${s.color}18, ${s.color}08)`
              : 'rgba(26,26,62,0.7)',
            border: `1px solid ${revealed.has(i) ? s.color + '40' : 'rgba(192,200,255,0.1)'}`,
            backdropFilter: 'blur(8px)',
          }}
          aria-pressed={revealed.has(i)}
          aria-label={`${s.number} things to ${s.sense.toLowerCase()}`}
        >
          <div className="flex items-center gap-4">
            <span
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg"
              style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}
            >
              {s.icon}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className="font-mono text-2xl font-bold"
                  style={{ color: s.color }}
                >
                  {s.number}
                </span>
                <span className="font-handwritten text-lg" style={{ color: 'var(--color-cream)' }}>
                  things to {s.sense}
                </span>
              </div>
              <AnimatePresence>
                {revealed.has(i) && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-body text-sm mt-1 overflow-hidden"
                    style={{ color: 'var(--color-chrome)' }}
                  >
                    {s.prompt}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <span
              className="font-mono text-xs flex-shrink-0"
              style={{ color: 'var(--color-chrome)', opacity: 0.4 }}
            >
              {revealed.has(i) ? '−' : '+'}
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  )
}
