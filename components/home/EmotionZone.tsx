'use client'

export default function EmotionZone() {
  return (
    <section
      style={{
        background: '#ffffff',
        padding: '80px 24px',
        borderTop: '1px solid #eee',
      }}
      aria-label="Why Empathway"
    >
      <div
        style={{
          maxWidth: 680,
          margin: '0 auto',
          border: '1px solid #ddd',
          padding: '48px 48px',
        }}
      >
        <h2 style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontWeight: 700,
          fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
          color: '#111',
          letterSpacing: '-0.02em',
          marginBottom: 20,
        }}>
          Why Empathway?
        </h2>

        <div style={{ width: 60, height: 1, background: '#111', marginBottom: 24 }} />

        <p style={{
          fontFamily: '"Special Elite", "Courier New", monospace',
          fontSize: '0.92rem',
          color: '#555',
          lineHeight: 1.9,
          maxWidth: 520,
        }}>
          Because growth happens in the unfinished spaces, the vulnerable moments,
          the beautifully imperfect journey forward.
        </p>
      </div>
    </section>
  )
}
