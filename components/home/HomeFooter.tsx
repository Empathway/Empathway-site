'use client'

import Link from 'next/link'

const LINKS = [
  { href: '/chat',      label: 'Articles' },
  { href: '/workshops', label: 'Resources' },
  { href: '/sessions',  label: 'About' },
  { href: '/reset',     label: 'Reset' },
]

export default function HomeFooter() {
  return (
    <footer
      style={{
        background: '#111111',
        borderTop: '1px solid #222',
        padding: '48px 24px 32px',
      }}
      aria-label="Site footer"
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 32,
          marginBottom: 32,
        }}>
          {/* Logo */}
          <div>
            <span style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontWeight: 700,
              fontSize: '1.6rem',
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}>
              Empathway
            </span>
            <p style={{
              fontFamily: '"Special Elite", "Courier New", monospace',
              fontSize: '0.75rem',
              color: 'rgba(255,255,255,0.4)',
              marginTop: 8,
              maxWidth: 220,
              lineHeight: 1.7,
            }}>
              A space to feel, heal, and find your way back.
            </p>
          </div>

          {/* Nav links */}
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  style={{
                    fontFamily: '"Special Elite", "Courier New", monospace',
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.5)',
                    textDecoration: 'none',
                    letterSpacing: '0.04em',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#fff' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.5)' }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div>
            <Link
              href="/chat"
              style={{
                display: 'inline-block',
                padding: '10px 24px',
                border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff',
                fontFamily: '"Special Elite", "Courier New", monospace',
                fontSize: '0.82rem',
                letterSpacing: '0.04em',
                textDecoration: 'none',
              }}
            >
              Start Reading →
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: 20,
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <p style={{
            fontFamily: '"Special Elite", "Courier New", monospace',
            fontSize: '0.7rem',
            color: 'rgba(255,255,255,0.25)',
            letterSpacing: '0.06em',
          }}>
            © 2026 Empathway · saieeshwar03@gmail.com
          </p>
          <p style={{
            fontFamily: '"Special Elite", "Courier New", monospace',
            fontSize: '0.7rem',
            color: 'rgba(255,255,255,0.25)',
          }}>
            Made with care ♡
          </p>
        </div>
      </div>
    </footer>
  )
}
