'use client'

import { motion } from 'framer-motion'

interface PolaroidCardProps {
  quote: string
  author?: string
  color?: string
  rotate?: number
  delay?: number
  floating?: boolean
}

function Pushpin({ color }: { color: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="22"
      viewBox="0 0 18 22"
      className="absolute"
      style={{ top: -10, left: '50%', transform: 'translateX(-50%)', zIndex: 5, filter: 'drop-shadow(0 2px 3px rgba(26,18,6,0.3))' }}
    >
      <circle cx="9" cy="7" r="6" fill={color} />
      <circle cx="9" cy="7" r="3.5" fill="rgba(255,255,255,0.4)" />
      <rect x="8" y="11" width="2" height="10" rx="1" fill={color} opacity="0.8" />
    </svg>
  )
}

export default function PolaroidCard({
  quote,
  author,
  color = 'var(--color-blue-ink)',
  rotate = 0,
  delay = 0,
  floating = false,
}: PolaroidCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: rotate - 4 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ rotate: 0, y: -12, scale: 1.05, zIndex: 10 }}
      className="relative inline-block"
      style={{
        animation: floating ? `float ${6 + delay}s ease-in-out infinite` : undefined,
        animationDelay: floating ? `${delay}s` : undefined,
      }}
    >
      <Pushpin color={color.startsWith('var') ? '#C8373C' : color} />

      {/* Polaroid frame — white card with thick bottom */}
      <div
        style={{
          background: '#FEFEFE',
          padding: '14px 14px 44px 14px',
          borderRadius: '2px',
          minWidth: 185,
          maxWidth: 225,
          boxShadow: '3px 6px 22px rgba(26,18,6,0.2), 1px 2px 6px rgba(26,18,6,0.1)',
          border: '1px solid rgba(26,18,6,0.07)',
        }}
      >
        {/* Photo area */}
        <div
          className="w-full mb-4 overflow-hidden flex items-center justify-center relative"
          style={{
            height: 115,
            background: `linear-gradient(135deg, ${color.startsWith('var') ? '#E8DABC' : color + '22'} 0%, #F4ECD8 100%)`,
            borderRadius: '1px',
          }}
        >
          {/* Abstract art marks */}
          <svg viewBox="0 0 120 80" width="100%" height="100%" style={{ opacity: 0.35 }}>
            <circle cx="30" cy="25" r="18" fill="none" stroke={color.startsWith('var') ? '#6B5540' : color} strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M50,60 Q70,20 100,45" stroke={color.startsWith('var') ? '#8A7B65' : color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <rect x="75" y="15" width="30" height="20" rx="2" fill="none" stroke={color.startsWith('var') ? '#6B5540' : color} strokeWidth="1.2" transform="rotate(8,90,25)" />
          </svg>
        </div>

        {/* Quote */}
        <p
          className="font-handwritten text-sm leading-snug text-center"
          style={{ color: 'var(--color-ink)', opacity: 0.88 }}
        >
          &ldquo;{quote}&rdquo;
        </p>

        {author && (
          <p
            className="font-mono text-center mt-2"
            style={{ color, fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.7 }}
          >
            — {author}
          </p>
        )}
      </div>
    </motion.div>
  )
}
