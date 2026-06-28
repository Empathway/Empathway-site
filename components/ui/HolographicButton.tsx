'use client'

import { useRef, MouseEvent, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'

interface HolographicButtonProps {
  children: ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  ariaLabel?: string
}

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

/* ============================================================
   HolographicButton — shimmer sweep CTA button
   The sweep animation runs on hover, revealing a light ray
   that travels across the button face
   ============================================================ */

export default function HolographicButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  ariaLabel,
}: HolographicButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const { setCursorVariant } = useAppStore()

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = buttonRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    btn.style.setProperty('--mouse-x', `${x}%`)
    btn.style.setProperty('--mouse-y', `${y}%`)
  }

  const baseClasses = `
    relative overflow-hidden rounded-xl font-medium font-body
    transition-all duration-300 select-none
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]
    focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-midnight)]
    disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
    ${SIZE_CLASSES[size]}
  `

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-[var(--color-electric-blue)] to-[var(--color-violet)]
      text-white shadow-[var(--shadow-glow-blue)]
      hover:shadow-[var(--shadow-glow-violet)] hover:scale-105 active:scale-95
    `,
    secondary: `
      bg-transparent text-[var(--color-cream)]
      border-2 border-[var(--color-electric-blue)]
      shadow-[inset_0_0_20px_rgba(74,123,247,0.1)]
      hover:border-[var(--color-cyan)] hover:shadow-[var(--shadow-glow-cyan)]
      hover:scale-105 active:scale-95
    `,
    ghost: `
      bg-transparent text-[var(--color-chrome)]
      hover:text-[var(--color-cream)] hover:bg-[rgba(255,255,255,0.06)]
      active:scale-95
    `,
  }

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {/* Holographic shimmer overlay */}
      {variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 rounded-xl opacity-0
            hover:opacity-100 transition-opacity duration-300
            overflow-hidden
          "
          style={{
            background: `
              radial-gradient(
                circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
                rgba(255,255,255,0.15) 0%,
                transparent 60%
              )
            `,
          }}
        />
      )}

      {/* Sweep animation */}
      {variant !== 'ghost' && (
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute top-0 -left-full w-1/3 h-full
            bg-gradient-to-r from-transparent via-white/20 to-transparent
            skew-x-[-20deg]
            group-hover:left-full transition-[left] duration-700 ease-in-out
          "
        />
      )}

      <span className="relative z-10 flex items-center gap-2 justify-center">
        {children}
      </span>
    </motion.button>
  )
}
