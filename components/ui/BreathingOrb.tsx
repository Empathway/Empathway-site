'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { gsap } from '@/lib/animations/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type Phase = 'inhale' | 'hold' | 'exhale' | 'rest'

const PHASES: { phase: Phase; duration: number; label: string; instruction: string }[] = [
  { phase: 'inhale', duration: 4, label: 'Breathe in',   instruction: 'Inhale slowly through your nose' },
  { phase: 'hold',   duration: 7, label: 'Hold',         instruction: 'Hold gently, without strain' },
  { phase: 'exhale', duration: 8, label: 'Breathe out',  instruction: 'Exhale slowly through your mouth' },
  { phase: 'rest',   duration: 1, label: 'Rest',          instruction: 'Pause naturally' },
]

export default function BreathingOrb() {
  const prefersReduced = useReducedMotion()
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [active, setActive] = useState(false)
  const [countdown, setCountdown] = useState(PHASES[0].duration)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const controls = useAnimation()

  const current = PHASES[phaseIdx]

  const startBreathing = () => {
    setActive(true)
    setPhaseIdx(0)
    setCountdown(PHASES[0].duration)
  }

  const stopBreathing = () => {
    setActive(false)
    if (intervalRef.current) clearInterval(intervalRef.current)
    controls.stop()
  }

  useEffect(() => {
    if (!active || prefersReduced) return

    const phase = PHASES[phaseIdx]
    const scale = phase.phase === 'inhale' ? 1.5 : phase.phase === 'hold' ? 1.5 : 1

    controls.start({
      scale,
      transition: { duration: phase.duration, ease: 'easeInOut' },
    })

    setCountdown(phase.duration)
    const tick = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(tick)
          setPhaseIdx((idx) => (idx + 1) % PHASES.length)
          return phase.duration
        }
        return c - 1
      })
    }, 1000)

    intervalRef.current = tick
    return () => clearInterval(tick)
  }, [active, phaseIdx, controls, prefersReduced])

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Orb */}
      <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
        {/* Outer glow rings */}
        {[1.4, 1.7, 2.0].map((scale, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 200,
              height: 200,
              border: '1px solid rgba(74,123,247,0.15)',
            }}
            animate={active && !prefersReduced ? { scale, opacity: [0.3, 0.1, 0.3] } : { scale: 1, opacity: 0.1 }}
            transition={{ duration: 4 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          />
        ))}

        {/* Main orb */}
        <motion.div
          animate={controls}
          initial={{ scale: 1 }}
          className="relative rounded-full flex items-center justify-center"
          style={{
            width: 120,
            height: 120,
            background: 'radial-gradient(circle at 35% 35%, rgba(74,123,247,0.8), rgba(123,97,255,0.6))',
            boxShadow: '0 0 60px rgba(74,123,247,0.4), 0 0 20px rgba(74,123,247,0.3)',
          }}
        >
          <span className="font-mono text-2xl font-bold" style={{ color: 'rgba(255,255,255,0.9)' }}>
            {active ? countdown : '·'}
          </span>
        </motion.div>
      </div>

      {/* Phase label */}
      <div className="text-center space-y-1 h-14">
        {active ? (
          <>
            <p className="font-handwritten text-2xl" style={{ color: 'var(--color-cyan)' }}>
              {current.label}
            </p>
            <p className="font-body text-sm" style={{ color: 'var(--color-chrome)' }}>
              {current.instruction}
            </p>
          </>
        ) : (
          <p className="font-body text-sm" style={{ color: 'var(--color-chrome)' }}>
            4-7-8 breathing · Tap to start
          </p>
        )}
      </div>

      {/* Controls */}
      <button
        onClick={active ? stopBreathing : startBreathing}
        className="px-8 py-3 rounded-2xl font-handwritten text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
        style={{
          background: active
            ? 'rgba(192,200,255,0.08)'
            : 'linear-gradient(135deg, var(--color-electric-blue), var(--color-cyan))',
          border: '1px solid rgba(192,200,255,0.15)',
          color: 'var(--color-cream)',
        }}
      >
        {active ? 'Pause' : 'Begin breathing'}
      </button>
    </div>
  )
}
