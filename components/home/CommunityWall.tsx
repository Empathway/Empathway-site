'use client'

const NODES = [
  {
    text: 'Real stories, real struggles—no polished highlight reels, just honest journeys.',
    top: '5%', left: '2%',
    lineX2: 220, lineY2: 120,
  },
  {
    text: 'Progress over perfection. Healing happens in layers, not overnight.',
    top: '5%', right: '2%',
    lineX2: 380, lineY2: 120,
  },
  {
    text: 'A safe space where vulnerability is strength and all emotions are valid.',
    bottom: '5%', left: '2%',
    lineX2: 220, lineY2: 280,
  },
  {
    text: "You're not alone. Shared unfinished beauty beats isolated perfection.",
    bottom: '5%', right: '2%',
    lineX2: 380, lineY2: 280,
  },
]

// Person stick figure icon for center
function PersonIcon() {
  return (
    <svg width="36" height="48" viewBox="0 0 36 48" fill="none" aria-hidden="true">
      <circle cx="18" cy="10" r="7" stroke="#111" strokeWidth="1.5" />
      <line x1="18" y1="17" x2="18" y2="36" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="24" x2="8"  y2="32" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="24" x2="28" y2="32" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="36" x2="10" y2="48" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="36" x2="26" y2="48" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function CommunityWall() {
  return (
    <section
      style={{
        background: '#ffffff',
        padding: '80px 24px 60px',
        borderTop: '1px solid #eee',
        overflow: 'hidden',
      }}
      aria-label="Community values"
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        {/* Mind map container — SVG + absolutely positioned nodes */}
        <div style={{ position: 'relative', width: '100%', minHeight: 440 }}>
          {/* SVG lines connecting center to nodes */}
          <svg
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              overflow: 'visible',
              pointerEvents: 'none',
            }}
            viewBox="0 0 600 400"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Lines from center (300,200) to approximate node centers */}
            <line x1="300" y1="200" x2="120" y2="90"  stroke="#ccc" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="300" y1="200" x2="480" y2="90"  stroke="#ccc" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="300" y1="200" x2="120" y2="310" stroke="#ccc" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="300" y1="200" x2="480" y2="310" stroke="#ccc" strokeWidth="1" strokeDasharray="4 4" />
          </svg>

          {/* Center node */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 80,
            height: 80,
            border: '2px solid #111',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#fff',
            zIndex: 2,
          }}>
            <PersonIcon />
          </div>

          {/* Satellite nodes */}
          {/* Top-left */}
          <div style={{ position: 'absolute', top: '2%', left: '0%', width: 175 }}>
            <div style={{
              border: '1px dashed #aaa',
              borderRadius: '50%',
              padding: '18px 16px',
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: '"Special Elite", "Courier New", monospace',
                fontSize: '0.7rem',
                color: '#555',
                lineHeight: 1.6,
              }}>
                Real stories, real struggles—no polished highlight reels, just honest journeys.
              </p>
            </div>
          </div>

          {/* Top-right */}
          <div style={{ position: 'absolute', top: '2%', right: '0%', width: 175 }}>
            <div style={{
              border: '1px dashed #aaa',
              borderRadius: '50%',
              padding: '18px 16px',
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: '"Special Elite", "Courier New", monospace',
                fontSize: '0.7rem',
                color: '#555',
                lineHeight: 1.6,
              }}>
                Progress over perfection. Healing happens in layers, not overnight.
              </p>
            </div>
          </div>

          {/* Bottom-left */}
          <div style={{ position: 'absolute', bottom: '2%', left: '0%', width: 175 }}>
            <div style={{
              border: '1px dashed #aaa',
              borderRadius: '50%',
              padding: '18px 16px',
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: '"Special Elite", "Courier New", monospace',
                fontSize: '0.7rem',
                color: '#555',
                lineHeight: 1.6,
              }}>
                A safe space where vulnerability is strength and all emotions are valid.
              </p>
            </div>
          </div>

          {/* Bottom-right */}
          <div style={{ position: 'absolute', bottom: '2%', right: '0%', width: 175 }}>
            <div style={{
              border: '1px dashed #aaa',
              borderRadius: '50%',
              padding: '18px 16px',
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: '"Special Elite", "Courier New", monospace',
                fontSize: '0.7rem',
                color: '#555',
                lineHeight: 1.6,
              }}>
                You&apos;re not alone. Shared unfinished beauty beats isolated perfection.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom text */}
        <p style={{
          fontFamily: '"Special Elite", "Courier New", monospace',
          fontSize: '0.88rem',
          color: '#555',
          textAlign: 'center',
          marginTop: 32,
          lineHeight: 1.8,
        }}>
          Together, we prove that{' '}
          <strong style={{ color: '#111', fontWeight: 700 }}>collective unfinished beauty</strong>
          {' '}is stronger than individual perfection.
        </p>
      </div>
    </section>
  )
}
