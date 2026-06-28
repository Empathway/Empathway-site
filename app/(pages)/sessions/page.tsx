'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import InkReveal from '@/components/ui/InkReveal'
import HandwrittenText from '@/components/ui/HandwrittenText'
import TapeStrip from '@/components/scrapbook/TapeStrip'
import { useAppStore } from '@/store/useAppStore'

const ROADMAP = [
  { step: 1, label: 'Waitlist', sub: 'You add your name. We hold your spot.',        stamp: '01', color: 'var(--color-blue-ink)',  active: true  },
  { step: 2, label: 'Match',    sub: 'We find a facilitator who fits your needs.',   stamp: '02', color: 'var(--color-pencil)',    active: false },
  { step: 3, label: 'Session',  sub: 'Your first 1:1 or group session.',             stamp: '03', color: 'var(--color-pencil)',    active: false },
  { step: 4, label: 'Grow',     sub: 'Ongoing support, at your pace.',               stamp: '04', color: 'var(--color-pencil)',    active: false },
]

const SUPPORT_TYPES = ['Anxiety & Stress', 'Depression & Mood', 'Grief & Loss', 'Relationships', 'Identity & Self-Worth', 'General Support']

function SilhouetteCard({ delay, rotate }: { delay: number; rotate: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.9 }}
      className="relative"
      style={{
        transform: `rotate(${rotate}deg)`,
        animation: `float ${7 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      <div
        style={{
          width: 160, height: 210, borderRadius: '3px',
          background: 'var(--color-paper-white)',
          border: '1px solid rgba(26,18,6,0.1)',
          boxShadow: '3px 5px 16px rgba(26,18,6,0.14)',
          overflow: 'hidden',
        }}
      >
        {/* Tape */}
        <div style={{
          position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
          width: 50, height: 18, background: 'rgba(249,199,132,0.7)', borderRadius: 2,
        }} />
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ background: 'linear-gradient(180deg, var(--color-paper-aged) 0%, var(--color-paper) 100%)' }}
        >
          <svg viewBox="0 0 80 100" width="80" height="100" aria-hidden="true">
            <ellipse cx="40" cy="28" rx="20" ry="22" fill="rgba(26,18,6,0.08)" />
            <path d="M10,100 Q10,65 40,62 Q70,65 70,100" fill="rgba(26,18,6,0.06)" />
          </svg>
        </div>
      </div>
      <p className="font-mono text-[10px] text-center mt-2" style={{ color: 'var(--color-pencil)', opacity: 0.6 }}>
        Coming soon
      </p>
    </motion.div>
  )
}

function useConfetti(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const triggerRef = useRef(false)
  const trigger = () => {
    const canvas = canvasRef.current
    if (!canvas || triggerRef.current) return
    triggerRef.current = true
    const ctx = canvas.getContext('2d')!
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    const particles = Array.from({ length: 80 }, () => ({
      x: canvas.width / 2, y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: -(3 + Math.random() * 8),
      color: ['#C8373C', '#1D5BA8', '#F9C784', '#9EDFB0', '#C4B8E8'][Math.floor(Math.random() * 5)],
      size: 4 + Math.random() * 6, life: 1,
    }))
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let alive = false
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.25; p.life -= 0.015
        if (p.life > 0) {
          alive = true; ctx.globalAlpha = p.life; ctx.fillStyle = p.color
          ctx.fillRect(p.x, p.y, p.size, p.size * 0.6)
        }
      }
      ctx.globalAlpha = 1
      if (alive) requestAnimationFrame(animate)
    }
    animate()
  }
  return trigger
}

export default function SessionsPage() {
  const { setCursorVariant } = useAppStore()
  const [form, setForm] = useState({ name: '', email: '', support: '', referral: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const triggerConfetti = useConfetti(canvasRef)

  const inputStyle = {
    background: 'var(--color-paper)',
    border: '1px solid rgba(26,18,6,0.15)',
    color: 'var(--color-ink)',
    borderRadius: '3px',
    fontFamily: 'var(--font-body)',
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setSubmitted(true)
    setLoading(false)
    setTimeout(triggerConfetti, 200)
  }

  return (
    <div
      className="min-h-screen pt-24 pb-16 px-4 relative overflow-hidden"
      style={{ background: 'var(--color-paper)' }}
    >
      {/* Left margin line */}
      <div
        aria-hidden="true"
        className="fixed top-0 bottom-0 pointer-events-none hidden lg:block"
        style={{ left: '6%', width: 1, background: 'rgba(200,55,60,0.18)' }}
      />

      <div className="max-w-5xl mx-auto relative z-10 space-y-20">
        {/* Header */}
        <InkReveal>
          <p className="font-mono text-xs tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--color-blue-ink)', opacity: 0.7 }}>
            Sessions · Coming soon
          </p>
          <HandwrittenText as="h1" underlineColor="var(--color-red-pen)" className="text-5xl md:text-6xl">
            A room of your own
          </HandwrittenText>
          <p className="font-body mt-6 max-w-lg" style={{ color: 'var(--color-ink-muted)', fontSize: '1.1rem' }}>
            One-on-one sessions with trained mental health facilitators. Launching soon.
            Add your name to the waitlist and we&apos;ll reach out when your spot is ready.
          </p>
        </InkReveal>

        {/* Silhouette cards */}
        <div className="flex items-end justify-center gap-8 flex-wrap">
          <SilhouetteCard delay={0}    rotate={-4} />
          <SilhouetteCard delay={0.15} rotate={2}  />
          <SilhouetteCard delay={0.3}  rotate={-2} />
        </div>

        {/* Roadmap */}
        <div className="space-y-6">
          <HandwrittenText as="h2" underlineColor="var(--color-blue-ink)" className="text-3xl">
            Your journey to a session
          </HandwrittenText>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ROADMAP.map((r, i) => (
              <InkReveal key={r.step} delay={i * 0.1}>
                <div
                  className="relative p-5 text-center"
                  style={{
                    background: 'var(--color-paper-white)',
                    border: '1px solid rgba(26,18,6,0.1)',
                    borderTop: `3px solid ${r.active ? r.color : 'rgba(26,18,6,0.08)'}`,
                    boxShadow: '2px 3px 12px rgba(26,18,6,0.1)',
                    borderRadius: '3px',
                    opacity: r.active ? 1 : 0.55,
                  }}
                >
                  <TapeStrip position="top-center" tilt={-2} />
                  <p className="font-mono font-bold text-2xl mb-2" style={{ color: r.active ? r.color : 'var(--color-pencil)' }}>
                    {r.stamp}
                  </p>
                  <p className="font-handwritten text-base font-bold" style={{ color: 'var(--color-ink)' }}>
                    {r.label}
                  </p>
                  <p className="font-body text-xs mt-1 leading-relaxed" style={{ color: 'var(--color-ink-muted)' }}>
                    {r.sub}
                  </p>
                </div>
              </InkReveal>
            ))}
          </div>
        </div>

        {/* Waitlist form */}
        <div className="relative">
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 pointer-events-none w-full h-full" />

          <div
            className="relative p-8"
            style={{
              background: 'var(--color-paper-white)',
              border: '1px solid rgba(26,18,6,0.1)',
              boxShadow: '4px 8px 24px rgba(26,18,6,0.14)',
              borderRadius: '3px',
            }}
          >
            <TapeStrip position="top-left" />
            <TapeStrip position="top-right" />

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-4"
                >
                  <p className="font-handwritten text-5xl" style={{ color: 'var(--color-red-pen)' }}>✓</p>
                  <h3 className="font-handwritten text-2xl" style={{ color: 'var(--color-ink)' }}>
                    You&apos;re on the list.
                  </h3>
                  <p className="font-body" style={{ color: 'var(--color-ink-muted)' }}>
                    We&apos;ll reach out to {form.email} when your spot is ready.
                    Thank you for trusting us with this.
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-handwritten text-2xl mb-2" style={{ color: 'var(--color-ink)' }}>
                    Join the waitlist
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--color-pencil)' }}>
                        Your name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        type="text" required value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onFocus={() => setCursorVariant('text')}
                        onBlur={() => setCursorVariant('default')}
                        className="w-full px-4 py-3 text-sm outline-none transition-all duration-200"
                        style={inputStyle}
                        placeholder="How would you like to be called?"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--color-pencil)' }}>
                        Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        type="email" required value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        onFocus={() => setCursorVariant('text')}
                        onBlur={() => setCursorVariant('default')}
                        className="w-full px-4 py-3 text-sm outline-none transition-all duration-200"
                        style={inputStyle}
                        placeholder="we'll reach out here"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--color-pencil)' }}>
                      What kind of support are you looking for?
                    </label>
                    <select
                      value={form.support}
                      onChange={(e) => setForm({ ...form, support: e.target.value })}
                      onFocus={() => setCursorVariant('text')}
                      onBlur={() => setCursorVariant('default')}
                      className="w-full px-4 py-3 text-sm outline-none appearance-none"
                      style={{ ...inputStyle, color: form.support ? 'var(--color-ink)' : 'var(--color-pencil)' }}
                    >
                      <option value="">Select a focus area</option>
                      {SUPPORT_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--color-pencil)' }}>
                      How did you hear about us? <span style={{ opacity: 0.5 }}>(optional)</span>
                    </label>
                    <input
                      type="text" value={form.referral}
                      onChange={(e) => setForm({ ...form, referral: e.target.value })}
                      onFocus={() => setCursorVariant('text')}
                      onBlur={() => setCursorVariant('default')}
                      className="w-full px-4 py-3 text-sm outline-none"
                      style={inputStyle}
                      placeholder="Word of mouth, social media, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-8 py-3 font-handwritten text-lg transition-all duration-200 disabled:opacity-60"
                    style={{
                      background: 'var(--color-ink)',
                      color: 'var(--color-paper-white)',
                      borderRadius: '3px',
                      fontSize: '1.2rem',
                    }}
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    {loading ? 'Adding you...' : 'Join the waitlist →'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
