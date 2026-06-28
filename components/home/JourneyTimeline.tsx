'use client'

import { motion } from 'framer-motion'

const MILESTONES = [
  { id: 1, label: 'You arrive',      sub: 'Exhausted, maybe scared. That\'s okay.',        color: '#8A7B65', stamp: '01', tape: 'rgba(249,199,132,0.65)', rotate: -1.5 },
  { id: 2, label: 'You feel heard',  sub: 'Someone listens. Really listens.',              color: '#1D5BA8', stamp: '02', tape: 'rgba(168,204,232,0.65)', rotate: 1.2  },
  { id: 3, label: 'You reset',       sub: 'A breath. A grounding moment. Space.',         color: '#2A8A5A', stamp: '03', tape: 'rgba(158,223,176,0.65)', rotate: -0.8 },
  { id: 4, label: 'You grow',        sub: 'Small shifts. New language for old feelings.',  color: '#C8373C', stamp: '04', tape: 'rgba(196,184,232,0.65)', rotate: 1.5  },
  { id: 5, label: 'You return',      sub: 'Whenever you need. Always welcome.',            color: '#B8900A', stamp: '05', tape: 'rgba(249,199,132,0.65)', rotate: -1.1 },
]

export default function JourneyTimeline() {
  return (
    <section
      className="relative py-32 px-4"
      style={{ background: 'var(--color-paper)' }}
      aria-label="Your journey"
    >
      {/* Ruled lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, rgba(26,18,6,0.04) 27px, rgba(26,18,6,0.04) 28px)',
        }}
      />
      {/* Left margin line */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 pointer-events-none hidden lg:block"
        style={{ left: '6%', width: 1, background: 'rgba(200,55,60,0.18)' }}
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Section header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="font-handwritten font-bold"
            style={{ fontSize: 'clamp(2.4rem, 4vw, 3.5rem)', color: 'var(--color-ink)' }}
          >
            Your journey
          </h2>
          <svg viewBox="0 0 180 10" style={{ width: 180, height: 10, margin: '0.5rem auto 0' }} aria-hidden="true">
            <path d="M2,7 C45,2 105,10 178,5" stroke="var(--color-red-pen)" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* Vertical card stack */}
        <div className="relative flex flex-col items-center gap-20">
          {/* Connecting thread */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 pointer-events-none"
            style={{ left: '50%', width: 1, borderLeft: '2px dashed rgba(26,18,6,0.1)', transform: 'translateX(-50%)' }}
          />

          {MILESTONES.map((m, i) => {
            const isLeft = i % 2 === 0
            return (
              <motion.div
                key={m.id}
                className="relative w-full flex"
                style={{ justifyContent: isLeft ? 'flex-start' : 'flex-end' }}
                initial={{ opacity: 0, x: isLeft ? -60 : 60, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Dot on the thread */}
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 -translate-y-1/2"
                  style={{
                    left: 'calc(50% - 6px)',
                    width: 12, height: 12, borderRadius: '50%',
                    background: m.color,
                    boxShadow: `0 0 0 3px var(--color-paper), 0 0 0 4px ${m.color}40`,
                    zIndex: 2,
                  }}
                />

                <div
                  style={{
                    width: '42%',
                    background: 'var(--color-paper-white)',
                    border: '1px solid rgba(26,18,6,0.1)',
                    borderTop: `3px solid ${m.color}`,
                    boxShadow: '3px 5px 18px rgba(26,18,6,0.13)',
                    borderRadius: '3px',
                    padding: '1.5rem',
                    position: 'relative',
                    transform: `rotate(${m.rotate}deg)`,
                  }}
                >
                  {/* Tape */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute', top: -10, left: '50%',
                      transform: 'translateX(-50%) rotate(-2deg)',
                      width: 52, height: 17,
                      background: m.tape, borderRadius: 2,
                    }}
                  />

                  <p
                    className="font-mono font-bold mb-3"
                    style={{ fontSize: '2rem', color: m.color, lineHeight: 1, letterSpacing: '-0.04em', opacity: 0.85 }}
                  >
                    {m.stamp}
                  </p>
                  <h3
                    className="font-handwritten font-bold text-lg leading-tight mb-2"
                    style={{ color: m.color }}
                  >
                    {m.label}
                  </h3>
                  <p
                    className="font-body text-xs leading-relaxed"
                    style={{ color: 'var(--color-ink-muted)' }}
                  >
                    {m.sub}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
