'use client'

const VALUES = [
  {
    title: 'Embrace Imperfection',
    description: 'Growth lives in the unfinished, the wobbly, the beautifully flawed.',
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
        <circle cx="26" cy="26" r="20" stroke="#111" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="26" cy="26" r="12" stroke="#111" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: 'Authentic Connections',
    description: 'Real bonds form through shared vulnerability, not polished facades.',
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
        <circle cx="18" cy="26" r="8" stroke="#111" strokeWidth="1.5" />
        <circle cx="34" cy="26" r="8" stroke="#111" strokeWidth="1.5" />
        <circle cx="18" cy="26" r="3" stroke="#111" strokeWidth="1" />
        <circle cx="34" cy="26" r="3" stroke="#111" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: 'Mindful Progress',
    description: 'Every trembling step forward matters, even when it feels incomplete.',
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
        <polyline points="10,38 20,28 28,32 42,16" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="36,16 42,16 42,22" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function FeaturedExperiences() {
  return (
    <section
      style={{
        background: '#ffffff',
        padding: '80px 24px',
        borderTop: '1px solid #eee',
      }}
      aria-label="Core values"
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ marginBottom: 16, borderBottom: '1px solid #eee', paddingBottom: 20 }}>
          <h2 style={{
            fontFamily: '"Special Elite", "Courier New", monospace',
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: 400,
            color: '#111',
            letterSpacing: '0.01em',
            marginBottom: 8,
          }}>
            Our Core Values
          </h2>
          <p style={{
            fontFamily: '"Special Elite", "Courier New", monospace',
            fontSize: '0.85rem',
            color: '#888',
            letterSpacing: '0.02em',
          }}>
            Three truths that guide our unfinished, evolving journey
          </p>
          {/* Thin divider */}
          <div style={{ width: 120, height: 1, background: '#ccc', marginTop: 16 }} />
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 0,
        }}>
          {VALUES.map((v, i) => (
            <div
              key={i}
              style={{
                border: '1px solid #ddd',
                borderLeft: i > 0 ? 'none' : '1px solid #ddd',
                padding: '36px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div style={{ opacity: 0.85 }}>{v.icon}</div>
              <h3 style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '1.15rem',
                fontWeight: 700,
                color: '#111',
                letterSpacing: '-0.01em',
              }}>
                {v.title}
              </h3>
              <p style={{
                fontFamily: '"Special Elite", "Courier New", monospace',
                fontSize: '0.82rem',
                color: '#777',
                lineHeight: 1.7,
              }}>
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
