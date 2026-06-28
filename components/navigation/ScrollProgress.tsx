'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

/* ============================================================
   ScrollProgress — thin gradient line at top of viewport
   Shows scroll position. Purely ambient, not interactive.
   ============================================================ */

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0%', background: '#111111' }}
      className="fixed top-0 left-0 right-0 z-[60] h-[1px] pointer-events-none"
    />
  )
}
