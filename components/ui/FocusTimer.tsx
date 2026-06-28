'use client'

import { useState, useEffect, useRef } from 'react'

const TOTAL_SECONDS = 25 * 60

export default function FocusTimer() {
  const [remaining, setRemaining] = useState(TOTAL_SECONDS)
  const [active, setActive] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const progress = 1 - remaining / TOTAL_SECONDS
  const circumference = 2 * Math.PI * 54
  const dashOffset = circumference * (1 - progress)

  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60

  useEffect(() => {
    if (active) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current!)
            setActive(false)
            return 0
          }
          return r - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [active])

  const reset = () => {
    setActive(false)
    setRemaining(TOTAL_SECONDS)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* SVG ring */}
      <div className="relative" style={{ width: 140, height: 140 }}>
        <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
          {/* Track */}
          <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(192,200,255,0.08)" strokeWidth="6" />
          {/* Progress */}
          <circle
            cx="70"
            cy="70"
            r="54"
            fill="none"
            stroke="var(--color-violet)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 70 70)"
            style={{ transition: 'stroke-dashoffset 1s linear', filter: 'drop-shadow(0 0 6px var(--color-violet))' }}
          />
        </svg>
        {/* Time display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <time
            dateTime={`PT${minutes}M${seconds}S`}
            className="font-mono font-bold tabular-nums"
            style={{ fontSize: '1.6rem', color: 'var(--color-cream)' }}
          >
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </time>
        </div>
      </div>

      <p className="font-body text-xs text-center" style={{ color: 'var(--color-chrome)', opacity: 0.5 }}>
        {remaining === 0 ? 'Session complete ✦' : active ? 'Focus session in progress' : '25 minute focus timer'}
      </p>

      <div className="flex gap-3">
        <button
          onClick={() => setActive((a) => !a)}
          className="px-6 py-2.5 rounded-xl font-handwritten text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-violet)]"
          style={{
            background: active ? 'rgba(192,200,255,0.08)' : 'linear-gradient(135deg, var(--color-violet), var(--color-electric-blue))',
            border: '1px solid rgba(192,200,255,0.12)',
            color: 'var(--color-cream)',
          }}
        >
          {active ? 'Pause' : remaining === 0 ? 'Done' : 'Start'}
        </button>
        <button
          onClick={reset}
          className="px-6 py-2.5 rounded-xl font-handwritten text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-chrome)]"
          style={{
            background: 'rgba(192,200,255,0.06)',
            border: '1px solid rgba(192,200,255,0.10)',
            color: 'var(--color-chrome)',
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
