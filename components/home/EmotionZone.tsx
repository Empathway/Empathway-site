'use client'

import { useMoodColor } from '@/store/useAppStore'
import EmotionBubble from '@/components/scrapbook/EmotionBubble'
import HandwrittenText from '@/components/ui/HandwrittenText'
import InkReveal from '@/components/ui/InkReveal'
import type { MoodType } from '@/store/useAppStore'

const MOODS: { label: string; mood: MoodType; size: number; delay: number }[] = [
  { label: 'Anxious',     mood: 'anxious',     size: 110, delay: 0    },
  { label: 'Hopeful',     mood: 'hopeful',     size: 95,  delay: 0.2  },
  { label: 'Tired',       mood: 'tired',       size: 105, delay: 0.1  },
  { label: 'Curious',     mood: 'curious',     size: 88,  delay: 0.35 },
  { label: 'Overwhelmed', mood: 'overwhelmed', size: 120, delay: 0.05 },
  { label: 'Sad',         mood: 'sad',         size: 92,  delay: 0.25 },
  { label: 'Angry',       mood: 'angry',       size: 98,  delay: 0.15 },
  { label: 'Grateful',    mood: 'grateful',    size: 102, delay: 0.3  },
  { label: 'Neutral',     mood: 'neutral',     size: 85,  delay: 0.4  },
]

export default function EmotionZone() {
  const moodColor = useMoodColor()

  return (
    <section
      className="relative py-32 px-4 overflow-hidden transition-all duration-1000"
      style={{ background: 'var(--color-paper)' }}
      aria-label="How are you feeling?"
    >
      {/* Faint mood wash — very subtle on paper */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 50%, ${moodColor.primary}12, transparent 70%)`,
        }}
      />

      {/* Left margin line */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 hidden lg:block pointer-events-none"
        style={{ left: '5%', width: 1, background: 'rgba(200,55,60,0.18)' }}
      />

      <div className="max-w-5xl mx-auto text-center space-y-16 relative z-10">
        <InkReveal>
          <HandwrittenText as="h2" underlineColor={moodColor.primary} className="text-4xl md:text-5xl">
            How are you feeling?
          </HandwrittenText>
          <p className="font-body mt-6 max-w-md mx-auto" style={{ color: 'var(--color-ink-muted)', fontSize: '1.05rem' }}>
            Pick what resonates. No judgement here.
          </p>
        </InkReveal>

        {/* Sticker cloud */}
        <div
          className="flex flex-wrap items-center justify-center gap-5 md:gap-7"
          role="group"
          aria-label="Emotion selection"
        >
          {MOODS.map((m) => (
            <EmotionBubble
              key={m.mood}
              label={m.label}
              mood={m.mood}
              size={m.size}
              delay={m.delay}
            />
          ))}
        </div>

        <InkReveal direction="fade" delay={0.2}>
          <p
            className="font-handwritten text-xl"
            style={{ color: moodColor.primary || 'var(--color-ink-muted)', transition: 'color 0.8s ease' }}
          >
            Whatever you&apos;re carrying — there&apos;s space for it here.
          </p>
        </InkReveal>
      </div>
    </section>
  )
}
