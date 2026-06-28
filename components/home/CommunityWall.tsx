'use client'

import PolaroidCard from '@/components/scrapbook/PolaroidCard'
import InkReveal from '@/components/ui/InkReveal'
import HandwrittenText from '@/components/ui/HandwrittenText'

const QUOTES = [
  { quote: 'Talking here was the first time I felt truly heard.',      author: 'A.', color: '#1D5BA8', rotate: -5,  delay: 0,    floating: true  },
  { quote: 'The breathing exercise at 2am saved me.',                  author: 'M.', color: '#C8373C', rotate: 3,   delay: 0.1,  floating: false },
  { quote: 'I didn\'t know how to ask for help. This felt different.', author: 'S.', color: '#7A5A9A', rotate: -2,  delay: 0.2,  floating: false },
  { quote: 'The workshop on anxiety changed how I understand myself.', author: 'R.', color: '#2A8A5A', rotate: 6,   delay: 0.05, floating: true  },
  { quote: 'Coming back here whenever I need to reset.',               author: 'J.', color: '#1D5BA8', rotate: -4,  delay: 0.25, floating: false },
  { quote: 'Something about this place just feels human.',             author: 'T.', color: '#C85010', rotate: 2,   delay: 0.15, floating: false },
]

function DoodleHeart({ x, y, size = 16, opacity = 0.18 }: { x: number; y: number; size?: number; opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, opacity }}
      viewBox="0 0 16 16"
    >
      <path
        d="M8,14 C8,14 1,9 1,5 C1,2.5 3,1 5,1 C6.5,1 7.5,2 8,3 C8.5,2 9.5,1 11,1 C13,1 15,2.5 15,5 C15,9 8,14 8,14 Z"
        fill="none" stroke="var(--color-red-pen)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

export default function CommunityWall() {
  return (
    <section
      className="relative py-32 px-4 overflow-hidden corkboard"
      aria-label="Community voices"
    >
      {/* Dark overlay for readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'rgba(30,18,8,0.22)' }}
      />

      {/* Decorative doodles */}
      <DoodleHeart x={5}  y={10} size={14} opacity={0.35} />
      <DoodleHeart x={92} y={18} size={20} opacity={0.28} />
      <DoodleHeart x={14} y={82} size={12} opacity={0.32} />
      <DoodleHeart x={86} y={76} size={16} opacity={0.3}  />
      <DoodleHeart x={50} y={4}  size={10} opacity={0.25} />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        <InkReveal>
          <HandwrittenText as="h2" underlineColor="var(--color-washi-peach)" className="text-4xl md:text-5xl">
            <span style={{ color: 'var(--color-paper-white)' }}>You&apos;re not alone</span>
          </HandwrittenText>
          <p className="font-body mt-4 max-w-md" style={{ color: 'rgba(253,251,244,0.75)', fontSize: '1.05rem' }}>
            Voices from the community. Real words. Real relief.
          </p>
        </InkReveal>

        {/* Polaroid masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10">
          {QUOTES.map((q, i) => (
            <div key={i} className="break-inside-avoid mb-10">
              <PolaroidCard
                quote={q.quote}
                author={q.author}
                color={q.color}
                rotate={q.rotate}
                delay={q.delay}
                floating={q.floating}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
