'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { href: '/chat',      label: 'Articles' },
  { href: '/workshops', label: 'Resources' },
  { href: '/sessions',  label: 'About' },
]

// Geometric icosahedron icon (simplified 2D projection)
function GeoIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="2.5" fill="#111" />
      <circle cx="11" cy="3"  r="1.5" fill="#111" />
      <circle cx="11" cy="19" r="1.5" fill="#111" />
      <circle cx="3"  cy="11" r="1.5" fill="#111" />
      <circle cx="19" cy="11" r="1.5" fill="#111" />
      <circle cx="5"  cy="5"  r="1.5" fill="#111" />
      <circle cx="17" cy="5"  r="1.5" fill="#111" />
      <circle cx="5"  cy="17" r="1.5" fill="#111" />
      <circle cx="17" cy="17" r="1.5" fill="#111" />
      <line x1="11" y1="3"  x2="5"  y2="5"  stroke="#111" strokeWidth="0.7" />
      <line x1="11" y1="3"  x2="17" y2="5"  stroke="#111" strokeWidth="0.7" />
      <line x1="11" y1="3"  x2="11" y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="5"  y1="5"  x2="3"  y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="5"  y1="5"  x2="11" y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="17" y1="5"  x2="19" y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="17" y1="5"  x2="11" y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="3"  y1="11" x2="5"  y2="17" stroke="#111" strokeWidth="0.7" />
      <line x1="3"  y1="11" x2="11" y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="19" y1="11" x2="17" y2="17" stroke="#111" strokeWidth="0.7" />
      <line x1="19" y1="11" x2="11" y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="5"  y1="17" x2="11" y2="19" stroke="#111" strokeWidth="0.7" />
      <line x1="5"  y1="17" x2="11" y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="17" y1="17" x2="11" y2="19" stroke="#111" strokeWidth="0.7" />
      <line x1="17" y1="17" x2="11" y2="11" stroke="#111" strokeWidth="0.7" />
      <line x1="11" y1="19" x2="11" y2="11" stroke="#111" strokeWidth="0.7" />
    </svg>
  )
}

export default function FloatingNav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  return (
    <>
      <header
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          justifyContent: 'center',
          padding: '14px 16px',
        }}
      >
        <nav
          aria-label="Main navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 0,
            background: '#ffffff',
            border: '1px solid #111111',
            padding: '6px 20px',
            maxWidth: 720,
            width: '100%',
            fontFamily: '"Special Elite", "Courier New", monospace',
            fontSize: '0.85rem',
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="Empathway home"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              textDecoration: 'none',
              marginRight: 20,
            }}
          >
            <GeoIcon />
            <span style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 700,
              fontSize: '1.05rem',
              color: '#111',
              letterSpacing: '-0.01em',
            }}>
              Empathway
            </span>
          </Link>

          {/* Divider */}
          <div style={{ width: 1, height: 18, background: '#ccc', marginRight: 20, flexShrink: 0 }} />

          {/* Desktop links */}
          <ul
            className="hidden md:flex"
            role="list"
            style={{ display: 'flex', alignItems: 'center', gap: 20, listStyle: 'none', flex: 1 }}
          >
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  style={{
                    color: pathname === href ? '#111' : '#666',
                    textDecoration: 'none',
                    fontSize: '0.83rem',
                    letterSpacing: '0.01em',
                    fontFamily: '"Special Elite", "Courier New", monospace',
                    borderBottom: pathname === href ? '1px solid #111' : 'none',
                    paddingBottom: pathname === href ? 1 : 0,
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Link
            href="/chat"
            className="hidden sm:inline-block"
            style={{
              marginLeft: 'auto',
              padding: '5px 16px',
              border: '1px solid #111',
              background: '#111',
              color: '#fff',
              fontFamily: '"Special Elite", "Courier New", monospace',
              fontSize: '0.83rem',
              letterSpacing: '0.02em',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            Start Reading
          </Link>

          {/* Mobile hamburger */}
          <button
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden"
            style={{
              marginLeft: 'auto',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
            }}
          >
            <span style={{ display: 'block', width: 18, height: 1, background: '#111' }} />
            <span style={{ display: 'block', width: 18, height: 1, background: '#111', opacity: mobileOpen ? 0 : 1 }} />
            <span style={{ display: 'block', width: 18, height: 1, background: '#111' }} />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-label="Mobile navigation"
          style={{
            position: 'fixed',
            top: 72,
            left: 16,
            right: 16,
            zIndex: 40,
            background: '#ffffff',
            border: '1px solid #111',
            padding: '16px 20px',
          }}
        >
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  style={{
                    display: 'block',
                    padding: '8px 0',
                    color: pathname === href ? '#111' : '#666',
                    fontFamily: '"Special Elite", "Courier New", monospace',
                    fontSize: '1rem',
                    borderBottom: '1px solid #eee',
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/chat"
                style={{
                  display: 'block',
                  padding: '10px 16px',
                  background: '#111',
                  color: '#fff',
                  fontFamily: '"Special Elite", "Courier New", monospace',
                  fontSize: '0.9rem',
                  textAlign: 'center',
                  marginTop: 8,
                }}
              >
                Start Reading
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  )
}
