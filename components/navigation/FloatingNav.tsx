'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useAppStore } from '@/store/useAppStore'

const NAV_LINKS = [
  { href: '/',           label: 'Home' },
  { href: '/chat',       label: 'Talk' },
  { href: '/workshops',  label: 'Workshops' },
  { href: '/sessions',   label: 'Sessions' },
  { href: '/reset',      label: 'Reset' },
]

export default function FloatingNav() {
  const pathname = usePathname()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastScrollY = useRef(0)
  const { mobileMenuOpen, setMobileMenuOpen, setCursorVariant } = useAppStore()

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)
      setHidden(y > lastScrollY.current && y > 80)
      lastScrollY.current = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMobileMenuOpen(false) }, [pathname, setMobileMenuOpen])

  return (
    <>
      <motion.header
        role="banner"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-3"
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between transition-all duration-500"
          style={scrolled ? {
            background: 'var(--color-paper-white)',
            borderRadius: '6px',
            border: '1px solid rgba(26,18,6,0.12)',
            boxShadow: '2px 4px 20px rgba(26,18,6,0.14), 0 1px 4px rgba(26,18,6,0.08)',
          } : {}}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="Empathway home"
            className="flex items-center gap-2 focus-visible:outline-none"
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <span
              className="font-handwritten font-bold"
              style={{ fontSize: '1.5rem', color: 'var(--color-ink)', letterSpacing: '-0.01em' }}
            >
              Empathway
            </span>
            {/* Red pen underline on logo */}
            <svg viewBox="0 0 90 6" style={{ width: 0, height: 0, overflow: 'visible', position: 'absolute' }} aria-hidden="true" />
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = pathname === href
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? 'page' : undefined}
                    className="relative px-4 py-2 text-sm font-body font-medium transition-colors duration-200 focus-visible:outline-none rounded-sm"
                    style={{ color: isActive ? 'var(--color-ink)' : 'var(--color-ink-muted)' }}
                    onMouseEnter={() => setCursorVariant('hover')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    <span className="relative z-10">{label}</span>

                    {/* Washi tape highlight for active */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-sm"
                        style={{ background: 'rgba(249,199,132,0.55)', zIndex: 0 }}
                        initial={false}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}

                    {/* Hand-drawn underline on active */}
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-3 right-3 block pointer-events-none">
                        <svg viewBox="0 0 60 6" className="w-full" style={{ height: 6 }} aria-hidden="true">
                          <motion.path
                            d="M1,4 C10,1 22,5 32,3 C42,1 52,4 59,3"
                            stroke="var(--color-red-pen)"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeOpacity="0.75"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                          />
                        </svg>
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/chat"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-handwritten transition-all duration-200 focus-visible:outline-none rounded-sm"
              style={{
                color: 'var(--color-paper-white)',
                background: 'var(--color-ink)',
                fontSize: '1rem', letterSpacing: '0.01em',
              }}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <span>Talk now</span>
              <span aria-hidden="true">→</span>
            </Link>

            {/* Hamburger */}
            <button
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2 transition-colors focus-visible:outline-none rounded-sm"
              style={{ color: 'var(--color-ink)' }}
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-0.5 bg-current rounded-full origin-center"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-0.5 bg-current rounded-full"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-0.5 bg-current rounded-full origin-center"
              />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu — sticky note style */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-x-4 top-24 z-40 p-5 md:hidden"
            style={{
              background: 'var(--color-paper-white)',
              border: '1px solid rgba(26,18,6,0.12)',
              boxShadow: '4px 8px 24px rgba(26,18,6,0.18)',
              borderRadius: '3px',
            }}
          >
            {/* Tape strip at top */}
            <div style={{
              position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
              width: 70, height: 20, background: 'rgba(249,199,132,0.7)',
              borderRadius: 2, boxShadow: 'inset 0 0 0 1px rgba(249,199,132,0.3)',
            }} />
            <ul className="flex flex-col gap-1" role="list">
              {NAV_LINKS.map(({ href, label }) => {
                const isActive = pathname === href
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isActive ? 'page' : undefined}
                      className="block px-4 py-3 text-base font-medium transition-colors duration-200 rounded-sm"
                      style={{
                        color: isActive ? 'var(--color-ink)' : 'var(--color-ink-muted)',
                        background: isActive ? 'rgba(249,199,132,0.4)' : 'transparent',
                        borderLeft: isActive ? '3px solid var(--color-red-pen)' : '3px solid transparent',
                        fontFamily: 'var(--font-handwritten)',
                        fontSize: '1.1rem',
                      }}
                    >
                      {label}
                    </Link>
                  </li>
                )
              })}
              <li className="pt-3 mt-1" style={{ borderTop: '1px solid rgba(26,18,6,0.08)' }}>
                <Link
                  href="/chat"
                  className="block px-4 py-3 text-base text-center font-handwritten rounded-sm"
                  style={{ background: 'var(--color-ink)', color: 'var(--color-paper-white)', fontSize: '1.1rem' }}
                >
                  Talk now →
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
