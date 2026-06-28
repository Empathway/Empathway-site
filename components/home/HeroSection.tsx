'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import ScrapbookButton from '@/components/ui/ScrapbookButton'

function CoffeeStain({ x, y, size = 80, opacity = 0.07 }: { x: string; y: string; size?: number; opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="absolute pointer-events-none"
      style={{ left: x, top: y, width: size, height: size, opacity }}
      viewBox="0 0 80 80"
    >
      <ellipse cx="40" cy="40" rx="37" ry="35" fill="none" stroke="#6B3F1A" strokeWidth="3.5" strokeDasharray="2 2.5" />
      <ellipse cx="40" cy="40" rx="28" ry="26" fill="rgba(107,63,26,0.06)" stroke="#6B3F1A" strokeWidth="1.5" strokeDasharray="4 5" />
    </svg>
  )
}

function WashiTape({ top, left, right, width, height, color, rotation = 0 }: {
  top?: string | number; left?: string | number; right?: string | number;
  width: number; height?: number; color: string; rotation?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute pointer-events-none"
      style={{
        top, left, right,
        width,
        height: height ?? 26,
        background: color,
        transform: `rotate(${rotation}deg)`,
        opacity: 0.85,
      }}
    />
  )
}

export default function HeroSection() {
  const { setCursorVariant } = useAppStore()

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100svh', background: 'var(--color-paper)', paddingTop: '5rem' }}
      aria-label="Hero"
    >
      {/* Red margin line */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 pointer-events-none hidden lg:block"
        style={{ left: '7vw', width: 1, background: 'rgba(200,55,60,0.22)' }}
      />

      {/* Coffee stains */}
      <CoffeeStain x="72%" y="6%"  size={110} opacity={0.06}  />
      <CoffeeStain x="84%" y="54%" size={70}  opacity={0.045} />
      <CoffeeStain x="3%"  y="74%" size={85}  opacity={0.05}  />
      <CoffeeStain x="56%" y="86%" size={55}  opacity={0.04}  />

      {/* Washi tape strips */}
      <WashiTape top={72}  right={-10}  width={300} color="rgba(168,204,232,0.55)" rotation={-9} />
      <WashiTape top={180} left="64%"  width={140} color="rgba(158,223,176,0.5)"  rotation={2}  />

      {/* Torn paper corner — top right */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 z-10"
        style={{ width: 220, height: 185, pointerEvents: 'none' }}
      >
        <div
          style={{
            position: 'absolute', inset: 0,
            background: 'var(--color-paper-white)',
            clipPath: 'polygon(38% 0%, 100% 0%, 100% 100%, 0% 58%)',
            boxShadow: '-4px 5px 14px rgba(26,18,6,0.1)',
          }}
        />
        <div style={{
          position: 'absolute', top: 18, right: 44,
          width: 58, height: 20,
          background: 'rgba(249,199,132,0.7)',
          transform: 'rotate(-38deg)', borderRadius: 2,
        }} />
        <p
          className="absolute font-handwritten"
          style={{ top: 30, right: 16, maxWidth: 115, transform: 'rotate(4deg)', color: 'var(--color-ink)', fontSize: '0.72rem', lineHeight: 1.5, opacity: 0.65 }}
        >
          you found it.<br />come in ↓
        </p>
      </div>

      {/* Left margin note */}
      <p
        aria-hidden="true"
        className="font-mono absolute hidden xl:block"
        style={{
          top: '44%', left: '1.4rem',
          fontSize: '0.6rem', color: 'var(--color-red-pen)', opacity: 0.45,
          transform: 'rotate(-90deg)', transformOrigin: '50% 50%',
          whiteSpace: 'nowrap', letterSpacing: '0.2em', pointerEvents: 'none',
        }}
      >
        this is where it starts →
      </p>

      {/* ── MAIN CONTENT — centered with max-width ── */}
      <div
        className="relative z-10 flex flex-col justify-center max-w-4xl mx-auto"
        style={{
          paddingLeft: 'clamp(2rem, 8vw, 6rem)',
          paddingRight: 'clamp(2rem, 6vw, 4rem)',
          paddingTop: '3rem',
          paddingBottom: '5rem',
          minHeight: 'calc(100svh - 5rem)',
        }}
      >
        {/* Stamp label */}
        <motion.div
          className="font-mono inline-block mb-8 self-start"
          style={{
            fontSize: '0.62rem', letterSpacing: '0.32em',
            color: 'var(--color-blue-ink)', textTransform: 'uppercase',
            padding: '4px 10px',
            border: '1.5px solid var(--color-blue-ink)',
            opacity: 0, transform: 'rotate(-1deg)',
          }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          mental wellness space
        </motion.div>

        {/* Headline */}
        <div className="relative" style={{ marginBottom: '0.5rem' }}>
          <motion.div
            aria-hidden="true"
            className="absolute pointer-events-none"
            style={{ bottom: 4, left: -8, height: 28, background: 'var(--color-highlight)', zIndex: 0, width: '72%' }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
          <motion.h1
            className="font-display font-bold relative z-10"
            style={{
              fontSize: 'clamp(4rem, 9vw, 9rem)',
              lineHeight: 0.9, color: 'var(--color-ink)',
              letterSpacing: '-0.04em',
            }}
            initial={{ opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.19, 1, 0.22, 1] }}
          >
            Empath<span style={{ color: 'var(--color-red-pen)' }}>way</span>
          </motion.h1>

          <svg
            aria-hidden="true"
            viewBox="0 0 520 14"
            preserveAspectRatio="none"
            style={{
              position: 'absolute', bottom: -6, left: '1%',
              width: '72%', height: 14, overflow: 'visible',
              zIndex: 2, pointerEvents: 'none',
            }}
          >
            <motion.path
              d="M0,10 C38,4 78,13 118,8 C158,3 198,12 238,7 C278,2 318,11 358,7 C398,3 438,11 478,8 L510,9"
              stroke="var(--color-red-pen)"
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.5, delay: 0.75, ease: 'easeOut' }}
            />
          </svg>
        </div>

        {/* Tagline */}
        <motion.p
          className="font-handwritten relative"
          style={{
            fontSize: 'clamp(1.3rem, 2.4vw, 2rem)',
            color: 'var(--color-red-pen)',
            transform: 'rotate(-2deg)',
            marginTop: '1rem',
            marginLeft: '2%',
            marginBottom: '2.5rem',
            zIndex: 5,
          }}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          you don&apos;t have to feel this alone
        </motion.p>

        {/* Pull quote */}
        <motion.blockquote
          className="font-serif italic mb-12"
          style={{
            fontSize: 'clamp(0.9rem, 1.5vw, 1.15rem)',
            letterSpacing: '0.06em',
            color: 'var(--color-ink-muted)',
            maxWidth: 340, lineHeight: 1.8,
            borderLeft: '2px solid rgba(26,18,6,0.1)',
            paddingLeft: '1rem',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 2, delay: 1.45 }}
        >
          a place for every part of you<br />
          that has nowhere else to go
        </motion.blockquote>

        {/* CTA row */}
        <motion.div
          className="flex flex-wrap items-center gap-6"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.7 }}
        >
          <ScrapbookButton href="/chat" delay={1.7}>
            Talk to someone →
          </ScrapbookButton>

          <Link
            href="/reset"
            className="font-handwritten"
            style={{
              fontSize: '1.1rem', color: 'var(--color-ink-muted)',
              letterSpacing: '0.03em',
              textDecoration: 'underline',
              textDecorationStyle: 'wavy',
              textDecorationColor: 'var(--color-pencil)',
              textUnderlineOffset: '5px',
            }}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            or find your calm
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1.2 }}
        style={{ pointerEvents: 'none' }}
      >
        <svg width="16" height="28" viewBox="0 0 16 28">
          <motion.path
            d="M8,3 L8,22 M3,17 L8,22 L13,17"
            stroke="var(--color-ink)"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{
              duration: 0.9, delay: 2.8, ease: 'easeOut',
              repeat: Infinity, repeatType: 'loop', repeatDelay: 2.2,
            }}
          />
        </svg>
      </motion.div>
    </section>
  )
}
