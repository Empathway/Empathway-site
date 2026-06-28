'use client'

import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'

/* ============================================================
   useScrollProgress — tracks scroll position (0–1)
   Updates global Zustand store so any component can read it
   ============================================================ */

export function useScrollProgress() {
  const setScrollProgress = useAppStore((s) => s.setScrollProgress)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? scrollTop / docHeight : 0
      setScrollProgress(Math.min(1, Math.max(0, progress)))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // initial call

    return () => window.removeEventListener('scroll', handleScroll)
  }, [setScrollProgress])
}