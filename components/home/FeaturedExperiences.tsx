'use client'

import ScrapbookCard from '@/components/scrapbook/ScrapbookCard'
import InkReveal from '@/components/ui/InkReveal'
import HandwrittenText from '@/components/ui/HandwrittenText'

const CARDS = [
  {
    title: 'Talk to someone',
    description: 'Our AI companion listens without judgement. Share what\'s on your mind — in your own words, at your own pace.',
    emoji: '💬',
    href: '/chat',
    rotate: -3,
    delay: 0,
    accent: 'var(--color-blue-ink)',
  },
  {
    title: 'Find your calm',
    description: 'Breathing exercises, grounding cards, focus timers. A decompression space designed to slow your nervous system.',
    emoji: '🌿',
    href: '/reset',
    rotate: 2,
    delay: 0.15,
    accent: 'var(--color-cyan)',
  },
  {
    title: 'Join a session',
    description: 'Community workshops on topics that matter — anxiety, grief, identity. Facilitated, warm, and genuinely useful.',
    emoji: '✨',
    href: '/workshops',
    rotate: -1.5,
    delay: 0.3,
    accent: 'var(--color-red-pen)',
  },
]

export default function FeaturedExperiences() {
  return (
    <section
      className="relative py-32 px-4 overflow-hidden"
      style={{ background: 'var(--color-paper-aged)' }}
      aria-label="Featured experiences"
    >
      {/* Torn top edge */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{ height: 48 }}
      >
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,32 C80,10 160,48 240,28 C320,8 400,44 480,24 C560,4 640,44 720,24 C800,4 880,42 960,24 C1040,6 1120,46 1200,28 C1280,10 1360,44 1440,28 L1440,0 L0,0 Z"
            fill="var(--color-paper)"
          />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto space-y-16 pt-8">
        <InkReveal>
          <HandwrittenText as="h2" underlineColor="var(--color-blue-ink)" className="text-4xl md:text-5xl">
            Find your space
          </HandwrittenText>
          <p className="font-body mt-5 max-w-md" style={{ color: 'var(--color-ink-muted)', fontSize: '1.05rem' }}>
            Three doors. All of them safe.
          </p>
        </InkReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {CARDS.map((card) => (
            <ScrapbookCard key={card.href} {...card} />
          ))}
        </div>
      </div>

      {/* Torn bottom edge */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ height: 48 }}
      >
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,16 C80,38 160,4 240,24 C320,44 400,8 480,28 C560,48 640,8 720,28 C800,48 880,10 960,30 C1040,50 1120,12 1200,28 C1280,44 1360,10 1440,24 L1440,48 L0,48 Z"
            fill="var(--color-paper)"
          />
        </svg>
      </div>
    </section>
  )
}
