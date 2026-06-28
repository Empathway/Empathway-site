'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import BreathingOrb from '@/components/ui/BreathingOrb'
import FocusTimer from '@/components/ui/FocusTimer'
import GroundingCards from '@/components/ui/GroundingCards'
import InkReveal from '@/components/ui/InkReveal'
import HandwrittenText from '@/components/ui/HandwrittenText'
import TapeStrip from '@/components/scrapbook/TapeStrip'
import { useAppStore } from '@/store/useAppStore'

const AMBIENT_VIDEOS = [
  { id: 'DWcJFNfaw9c', label: 'Forest rain',   thumb: '🌲' },
  { id: 'aXItOY0sLRY', label: 'Ocean waves',   thumb: '🌊' },
  { id: 'qYnA9wWFHLI', label: 'Mountain mist', thumb: '🏔' },
]

const BODY_SCAN = [
  { area: 'Feet & ankles', prompt: 'Notice any tension in your feet. Let them soften and settle.' },
  { area: 'Legs & knees',  prompt: 'Bring attention to your calves and thighs. Let them be heavy.' },
  { area: 'Stomach',       prompt: 'Rest your awareness here. Notice each breath move your belly.' },
  { area: 'Chest & heart', prompt: 'Place a hand here if you like. Feel the warmth.' },
  { area: 'Shoulders',     prompt: 'Let them drop. Further than you think they can.' },
  { area: 'Face & jaw',    prompt: 'Unclench your jaw. Soften around your eyes. You\'re safe.' },
]

function PaperCard({ children, glowColor }: { children: React.ReactNode; glowColor?: string }) {
  return (
    <div
      className="relative"
      style={{
        background: 'var(--color-paper-white)',
        border: `1px solid rgba(26,18,6,0.1)`,
        borderTop: glowColor ? `3px solid ${glowColor}` : '1px solid rgba(26,18,6,0.1)',
        boxShadow: '3px 5px 18px rgba(26,18,6,0.12)',
        borderRadius: '3px',
        padding: '2rem',
      }}
    >
      <TapeStrip position="top-left"  />
      <TapeStrip position="top-right" />
      {children}
    </div>
  )
}

export default function ResetPage() {
  const { ambientAudioEnabled, toggleAmbientAudio } = useAppStore()
  const [activeVideo, setActiveVideo] = useState<string | null>(null)
  const journalRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const textarea = journalRef.current
    if (!textarea) return
    return () => { textarea.value = '' }
  }, [])

  return (
    <div
      className="min-h-screen pt-24 pb-20 relative"
      style={{ background: 'var(--color-paper)' }}
    >
      {/* Left margin line */}
      <div
        aria-hidden="true"
        className="fixed top-0 bottom-0 pointer-events-none hidden lg:block"
        style={{ left: '6%', width: 1, background: 'rgba(200,55,60,0.18)' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-16">
        {/* Header */}
        <InkReveal>
          <p className="font-mono text-xs tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--color-blue-ink)', opacity: 0.7 }}>
            Reset · Decompression space
          </p>
          <HandwrittenText as="h1" underlineColor="var(--color-blue-ink)" className="text-5xl md:text-6xl">
            Breathe. Slow down.
          </HandwrittenText>
          <p className="font-body mt-6 max-w-lg" style={{ color: 'var(--color-ink-muted)', fontSize: '1.05rem' }}>
            Everything here is designed to slow your nervous system.
            No timers. No pressure. Just tools that work.
          </p>
        </InkReveal>

        {/* Breathing orb */}
        <InkReveal delay={0.1}>
          <PaperCard glowColor="var(--color-blue-ink)">
            <div className="text-center mb-8">
              <HandwrittenText as="h2" underlineColor="var(--color-blue-ink)" className="text-2xl">
                Breathing exercise
              </HandwrittenText>
            </div>
            <BreathingOrb />
          </PaperCard>
        </InkReveal>

        {/* Focus timer */}
        <InkReveal delay={0.1}>
          <PaperCard glowColor="var(--color-red-pen)">
            <div className="text-center mb-8">
              <HandwrittenText as="h2" underlineColor="var(--color-red-pen)" className="text-2xl">
                Focus timer
              </HandwrittenText>
              <p className="font-body text-sm mt-2" style={{ color: 'var(--color-ink-muted)' }}>
                25 minutes of calm presence
              </p>
            </div>
            <FocusTimer />
          </PaperCard>
        </InkReveal>

        {/* Grounding cards */}
        <InkReveal delay={0.1}>
          <PaperCard glowColor="var(--color-cyan)">
            <div className="mb-8">
              <HandwrittenText as="h2" underlineColor="var(--color-cyan)" className="text-2xl">
                Grounding — 5·4·3·2·1
              </HandwrittenText>
            </div>
            <GroundingCards />
          </PaperCard>
        </InkReveal>

        {/* Ambient videos */}
        <InkReveal delay={0.1}>
          <PaperCard>
            <div className="mb-6">
              <HandwrittenText as="h2" underlineColor="var(--color-washi-mint)" className="text-2xl">
                Calming soundscapes
              </HandwrittenText>
            </div>
            <div className="flex flex-wrap gap-3 mb-6">
              {AMBIENT_VIDEOS.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setActiveVideo(activeVideo === v.id ? null : v.id)}
                  className="flex items-center gap-2 px-4 py-2.5 font-handwritten text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-ink)]"
                  style={{
                    background: activeVideo === v.id ? 'rgba(158,223,176,0.4)' : 'rgba(26,18,6,0.04)',
                    border: `1px solid ${activeVideo === v.id ? 'rgba(158,223,176,0.6)' : 'rgba(26,18,6,0.1)'}`,
                    color: 'var(--color-ink)',
                    borderRadius: '3px',
                    fontSize: '1rem',
                  }}
                  aria-pressed={activeVideo === v.id}
                >
                  <span>{v.thumb}</span>
                  <span>{v.label}</span>
                </button>
              ))}
            </div>
            {activeVideo && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden"
                style={{ aspectRatio: '16/9', borderRadius: '3px' }}
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1&controls=1&rel=0&modestbranding=1`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
                  allowFullScreen
                  title="Ambient soundscape video"
                  loading="lazy"
                />
              </motion.div>
            )}
          </PaperCard>
        </InkReveal>

        {/* Body scan */}
        <InkReveal delay={0.1}>
          <PaperCard glowColor="var(--color-washi-peach)">
            <div className="mb-8">
              <HandwrittenText as="h2" underlineColor="var(--color-washi-peach)" className="text-2xl">
                Body scan
              </HandwrittenText>
              <p className="font-body text-sm mt-2" style={{ color: 'var(--color-ink-muted)' }}>
                Scroll slowly. Give each area a moment.
              </p>
            </div>
            <div className="space-y-6">
              {BODY_SCAN.map((item, i) => (
                <InkReveal key={item.area} delay={i * 0.08} direction="left">
                  <div className="space-y-1.5">
                    <p className="font-handwritten text-lg" style={{ color: 'var(--color-red-pen)' }}>
                      {item.area}
                    </p>
                    <p className="font-body text-base leading-relaxed" style={{ color: 'var(--color-ink)', opacity: 0.85 }}>
                      {item.prompt}
                    </p>
                  </div>
                </InkReveal>
              ))}
            </div>
          </PaperCard>
        </InkReveal>

        {/* Journaling */}
        <InkReveal delay={0.1}>
          <PaperCard>
            <div className="mb-6">
              <HandwrittenText as="h2" underlineColor="var(--color-pencil)" className="text-2xl">
                Just write
              </HandwrittenText>
              <p className="font-body text-sm mt-2" style={{ color: 'var(--color-ink-muted)' }}>
                Unsaved. Unread. Only yours. Clears when you leave.
              </p>
            </div>
            {/* Ruled lines inside textarea area */}
            <div
              className="relative"
              style={{
                backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, rgba(26,18,6,0.06) 27px, rgba(26,18,6,0.06) 28px)',
              }}
            >
              <textarea
                ref={journalRef}
                placeholder="What's here right now? Let it out..."
                className="w-full min-h-40 bg-transparent font-body text-base outline-none resize-none leading-relaxed relative z-10"
                style={{
                  color: 'var(--color-ink)',
                  caretColor: 'var(--color-red-pen)',
                  lineHeight: '27px',
                }}
                aria-label="Private journaling space"
              />
            </div>
          </PaperCard>
        </InkReveal>

        {/* Ambient audio toggle */}
        <div className="flex justify-center pb-8">
          <button
            onClick={toggleAmbientAudio}
            className="flex items-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink)]"
            style={{
              background: ambientAudioEnabled ? 'rgba(158,223,176,0.3)' : 'rgba(26,18,6,0.05)',
              border: `1px solid ${ambientAudioEnabled ? 'rgba(158,223,176,0.5)' : 'rgba(26,18,6,0.1)'}`,
              color: 'var(--color-ink)',
              borderRadius: '3px',
            }}
            aria-pressed={ambientAudioEnabled}
          >
            <span>{ambientAudioEnabled ? '🔊' : '🔇'}</span>
            <span>Ambient sound {ambientAudioEnabled ? 'on' : 'off'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
