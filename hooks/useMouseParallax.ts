'use client'

import { useEffect, useRef, useState } from 'react'

interface MousePosition {
  x: number  // -1 to 1 (normalised from center)
  y: number  // -1 to 1 (normalised from center)
  rawX: number
  rawY: number
}

/* ============================================================
   useMouseParallax — normalised mouse position for parallax
   Returns values from -1 to 1 relative to viewport center
   ============================================================ */

export function useMouseParallax(smoothing = 0.08): MousePosition {
  const [mouse, setMouse] = useState<MousePosition>({
    x: 0, y: 0, rawX: 0, rawY: 0,
  })

  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const rafId = useRef<number>(0)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }

    // Touch fallback using device orientation
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        target.current.x = Math.max(-1, Math.min(1, e.gamma / 30))
        target.current.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30))
      }
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('deviceorientation', handleOrientation, { passive: true })

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * smoothing
      current.current.y += (target.current.y - current.current.y) * smoothing

      setMouse({
        x: current.current.x,
        y: current.current.y,
        rawX: target.current.x,
        rawY: target.current.y,
      })

      rafId.current = requestAnimationFrame(animate)
    }

    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('deviceorientation', handleOrientation)
      cancelAnimationFrame(rafId.current)
    }
  }, [smoothing])

  return mouse
}