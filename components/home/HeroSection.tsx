'use client'

import Link from 'next/link'

const LABELS = [
  { text: 'Gratitude',   top: '18%', left: '8%',  rotate: -4 },
  { text: 'Acceptance',  top: '35%', left: '5%',  rotate: 2  },
  { text: 'Resilience',  top: '22%', right: '9%', rotate: 3  },
  { text: 'Self-Love',   top: '55%', right: '7%', rotate: -2 },
  { text: 'Growth',      top: '68%', left: '10%', rotate: 1  },
  { text: 'Healing',     top: '78%', right: '12%',rotate: -3 },
  { text: 'Progress',    top: '45%', left: '3%',  rotate: 2  },
  { text: 'Therapy',     top: '82%', left: '6%',  rotate: -1 },
]

// Placeholder polaroid cards scattered in background
const POLAROIDS = [
  { top: '8%',  left: '3%',   rotate: -8,  width: 90,  label: 'Therapy session' },
  { top: '12%', right: '3%',  rotate: 6,   width: 85,  label: 'Progress' },
  { top: '38%', left: '2%',   rotate: -5,  width: 95,  label: '' },
  { top: '55%', right: '2%',  rotate: 4,   width: 80,  label: '' },
  { top: '65%', left: '5%',   rotate: 7,   width: 90,  label: '' },
  { top: '70%', right: '4%',  rotate: -6,  width: 88,  label: '' },
  { top: '28%', right: '7%',  rotate: 3,   width: 76,  label: 'Healing' },
  { top: '80%', left: '2%',   rotate: -3,  width: 82,  label: '' },
]

function PolaroidCard({ top, left, right, rotate, width, label }: {
  top: string; left?: string; right?: string; rotate: number; width: number; label: string
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top, left, right,
        width,
        transform: `rotate(${rotate}deg)`,
        background: '#fff',
        border: '1px solid #ddd',
        boxShadow: '2px 3px 10px rgba(0,0,0,0.12)',
        padding: '6px 6px 20px',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <div style={{
        width: '100%',
        aspectRatio: '1',
        background: 'linear-gradient(135deg, #e8e8e8, #d0d0d0)',
        marginBottom: 4,
      }} />
      {label && (
        <p style={{
          fontSize: '0.5rem',
          textAlign: 'center',
          color: '#999',
          fontFamily: '"Special Elite", monospace',
          letterSpacing: '0.05em',
        }}>
          {label}
        </p>
      )}
    </div>
  )
}

function StickyLabel({ text, top, left, right, rotate }: {
  text: string; top: string; left?: string; right?: string; rotate: number
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top, left, right,
        background: '#f5f5f5',
        border: '1px solid #ddd',
        padding: '2px 8px',
        fontSize: '0.6rem',
        fontFamily: '"Special Elite", monospace',
        color: '#888',
        letterSpacing: '0.08em',
        transform: `rotate(${rotate}deg)`,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {text}
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100svh',
        background: '#ffffff',
        paddingTop: '5rem',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-label="Hero"
    >
      {/* Scattered background polaroids */}
      {POLAROIDS.map((p, i) => (
        <PolaroidCard key={i} {...p} />
      ))}

      {/* Scattered sticky labels */}
      {LABELS.map((l, i) => (
        <StickyLabel key={i} {...l} />
      ))}

      {/* Corner brackets */}
      <svg aria-hidden="true" style={{ position: 'absolute', top: 90, left: 24, width: 20, height: 20, opacity: 0.3 }} viewBox="0 0 20 20">
        <path d="M20,2 L2,2 L2,20" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="square" />
      </svg>
      <svg aria-hidden="true" style={{ position: 'absolute', bottom: 40, right: 24, width: 20, height: 20, opacity: 0.3 }} viewBox="0 0 20 20">
        <path d="M0,18 L18,18 L18,0" stroke="#111" strokeWidth="1.5" fill="none" strokeLinecap="square" />
      </svg>

      {/* Main content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          maxWidth: 640,
          padding: '0 24px',
        }}
      >
        <h1
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontWeight: 700,
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            color: '#111',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            marginBottom: '1.2rem',
          }}
        >
          Your Mental Health<br />Journey
        </h1>

        <p
          style={{
            fontFamily: '"Special Elite", "Courier New", monospace',
            fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
            color: '#555',
            lineHeight: 1.7,
            maxWidth: 440,
            margin: '0 auto 2.5rem',
          }}
        >
          Real stories, honest struggles, and paths to healing
        </p>

        <Link
          href="/chat"
          style={{
            display: 'inline-block',
            padding: '12px 32px',
            border: '1px solid #111',
            background: '#fff',
            color: '#111',
            fontFamily: '"Special Elite", "Courier New", monospace',
            fontSize: '0.9rem',
            letterSpacing: '0.06em',
            textDecoration: 'none',
            transition: 'background 0.2s, color 0.2s',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget
            el.style.background = '#111'
            el.style.color = '#fff'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget
            el.style.background = '#fff'
            el.style.color = '#111'
          }}
        >
          Begin Exploring ↓
        </Link>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: 0.3,
        }}
      >
        <svg width="14" height="24" viewBox="0 0 14 24">
          <path d="M7,2 L7,20 M2,15 L7,20 L12,15"
            stroke="#111" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  )
}
