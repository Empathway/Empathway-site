'use client'

import { ReactNode, HTMLAttributes } from 'react'
import { motion, MotionProps } from 'framer-motion'

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'dark' | 'light' | 'colored'
  glow?: 'blue' | 'violet' | 'cyan' | 'coral' | 'none'
  animate?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'none'
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  motionProps?: MotionProps
}

const GLOW_CLASSES = {
  blue:   'shadow-[0_0_40px_rgba(74,123,247,0.2)] border-[rgba(74,123,247,0.2)]',
  violet: 'shadow-[0_0_40px_rgba(123,97,255,0.2)] border-[rgba(123,97,255,0.2)]',
  cyan:   'shadow-[0_0_40px_rgba(0,229,255,0.15)] border-[rgba(0,229,255,0.2)]',
  coral:  'shadow-[0_0_40px_rgba(255,123,156,0.15)] border-[rgba(255,123,156,0.2)]',
  none:   'border-[rgba(192,200,255,0.12)]',
}

const PADDING_CLASSES = {
  none: '',
  sm:   'p-4',
  md:   'p-6',
  lg:   'p-8',
}

const ROUNDED_CLASSES = {
  sm:  'rounded-lg',
  md:  'rounded-xl',
  lg:  'rounded-2xl',
  xl:  'rounded-3xl',
  '2xl': 'rounded-[2rem]',
}

/* ============================================================
   GlassPanel — frosted glass container
   Used across all pages for cards, modals, and info panels
   ============================================================ */

export default function GlassPanel({
  children,
  variant = 'dark',
  glow = 'none',
  animate = false,
  padding = 'md',
  rounded = 'xl',
  className = '',
  motionProps,
  ...rest
}: GlassPanelProps) {
  const variantClasses = {
    dark: 'bg-[rgba(26,26,62,0.55)] backdrop-blur-[16px] saturate-150',
    light: 'bg-[rgba(245,240,232,0.06)] backdrop-blur-[12px]',
    colored: 'bg-[rgba(74,123,247,0.08)] backdrop-blur-[16px]',
  }

  const classes = `
    border
    ${variantClasses[variant]}
    ${GLOW_CLASSES[glow]}
    ${PADDING_CLASSES[padding]}
    ${ROUNDED_CLASSES[rounded]}
    ${className}
  `

  if (animate) {
    return (
      <motion.div
        className={classes}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        {...motionProps}
        {...(rest as MotionProps)}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  )
}
