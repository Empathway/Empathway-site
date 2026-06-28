'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useCursorVariant } from '@/store/useAppStore'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/* ============================================================
   CursorGlow — replaces system cursor on desktop
   Three layers: dot (instant), ring (spring follow), glow (slow)
   Hides on touch devices and when reduced motion is preferred
   ============================================================ */

export default function CursorGlow() {
  const reducedMotion = useReducedMotion()
  const cursorVariant = useCursorVariant()
  const isVisible = useRef(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Dot follows instantly
  const dotX = useSpring(mouseX, { stiffness: 1000, damping: 50, mass: 0.1 })
  const dotY = useSpring(mouseY, { stiffness: 1000, damping: 50, mass: 0.1 })

  // Ring follows with soft spring
  const ringX = useSpring(mouseX, { stiffness: 200, damping: 28, mass: 0.5 })
  const ringY = useSpring(mouseY, { stiffness: 200, damping: 28, mass: 0.5 })

  // Glow follows slowly
  const glowX = useSpring(mouseX, { stiffness: 80, damping: 20, mass: 1 })
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 20, mass: 1 })

  useEffect(() => {
    // Hide on touch/mobile
    if (window.matchMedia('(hover: none)').matches) return

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible.current) {
        isVisible.current = true
      }
    }

    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [mouseX, mouseY])

  // Don't render on touch devices or reduced motion
  if (reducedMotion) return null

  const isHover = cursorVariant === 'hover'
  const isClick = cursorVariant === 'click'
  const isText  = cursorVariant === 'text'

  return (
    <>
      {/* Outer glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          width:  isHover ? 70 : 36,
          height: isHover ? 70 : 36,
          opacity: isClick ? 0.5 : 0.15,
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(26,18,6,0.5) 0%, transparent 70%)',
          filter: 'blur(10px)',
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width:  isHover ? 48 : isText ? 4 : 32,
          height: isHover ? 48 : isText ? 32 : 32,
          borderColor: isHover
            ? 'rgba(200,55,60,0.7)'
            : isClick
            ? 'rgba(29,91,168,0.8)'
            : 'rgba(26,18,6,0.3)',
          scale: isClick ? 0.8 : 1,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border"
      />

      {/* Dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width:  isHover ? 6 : 5,
          height: isHover ? 6 : 5,
          backgroundColor: isClick ? '#1D5BA8' : isHover ? '#C8373C' : '#1A1206',
          scale: isClick ? 1.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full"
      />
    </>
  )
}
