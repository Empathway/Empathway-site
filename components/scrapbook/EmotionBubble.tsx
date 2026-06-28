'use client'

import { motion } from 'framer-motion'
import { useAppStore, type MoodType } from '@/store/useAppStore'

interface EmotionBubbleProps {
  label: string
  mood: MoodType
  size?: number
  delay?: number
}

const MOOD_STICKERS: Record<MoodType, { bg: string; border: string; text: string; dot: string }> = {
  neutral:     { bg: '#EAF0FE', border: '#1D5BA8', text: '#1D5BA8', dot: '#1D5BA8' },
  anxious:     { bg: '#FEE8E8', border: '#C8373C', text: '#C8373C', dot: '#C8373C' },
  sad:         { bg: '#E8EFF8', border: '#3D5A8A', text: '#3D5A8A', dot: '#3D5A8A' },
  hopeful:     { bg: '#E8F8EF', border: '#2A8A5A', text: '#2A8A5A', dot: '#2A8A5A' },
  tired:       { bg: '#F3EEF8', border: '#7A5A9A', text: '#7A5A9A', dot: '#7A5A9A' },
  angry:       { bg: '#FFF1E8', border: '#C85010', text: '#C85010', dot: '#C85010' },
  curious:     { bg: '#FEFAE0', border: '#B8900A', text: '#B8900A', dot: '#B8900A' },
  overwhelmed: { bg: '#F4EEF8', border: '#9050C8', text: '#9050C8', dot: '#9050C8' },
  grateful:    { bg: '#FEF0F5', border: '#C8506A', text: '#C8506A', dot: '#C8506A' },
}

export default function EmotionBubble({ label, mood, size = 90, delay = 0 }: EmotionBubbleProps) {
  const { currentMood, setMood, setCursorVariant } = useAppStore()
  const isSelected = currentMood === mood
  const s = MOOD_STICKERS[mood]

  return (
    <motion.button
      onClick={() => setMood(mood)}
      onMouseEnter={() => setCursorVariant('hover')}
      onMouseLeave={() => setCursorVariant('default')}
      initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
      animate={{
        opacity: isSelected ? 1 : 0.72,
        scale: isSelected ? 1.12 : 1,
        rotate: 0,
        y: [0, -7, 0],
      }}
      transition={{
        opacity: { duration: 0.35 },
        scale:   { type: 'spring', stiffness: 280, damping: 18 },
        rotate:  { duration: 0.5, ease: 'easeOut' },
        y: { repeat: Infinity, duration: 3.2 + delay, ease: 'easeInOut', delay },
      }}
      style={{ width: size, height: size }}
      className="relative flex items-center justify-center rounded-full cursor-pointer outline-none"
      aria-pressed={isSelected}
      aria-label={`Select mood: ${label}`}
    >
      {/* Sticker fill */}
      <span
        className="absolute inset-0 rounded-full transition-all duration-400"
        style={{
          background: s.bg,
          border: `${isSelected ? 2.5 : 1.5}px solid ${s.border}`,
          boxShadow: isSelected
            ? `3px 4px 14px rgba(26,18,6,0.18), inset 0 1px 2px rgba(255,255,255,0.6)`
            : `2px 3px 8px rgba(26,18,6,0.1), inset 0 1px 2px rgba(255,255,255,0.5)`,
        }}
      />

      {/* Ink dot — top-right corner, sticker style */}
      {isSelected && (
        <span
          className="absolute"
          style={{
            top: '10%', right: '10%',
            width: Math.max(6, size * 0.08),
            height: Math.max(6, size * 0.08),
            borderRadius: '50%',
            background: s.dot,
            opacity: 0.9,
          }}
        />
      )}

      {/* Ripple burst on select */}
      {isSelected && (
        <motion.span
          className="absolute inset-0 rounded-full"
          initial={{ scale: 1, opacity: 0.5 }}
          animate={{ scale: 1.9, opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ border: `2px solid ${s.border}` }}
        />
      )}

      <span
        className="relative z-10 font-handwritten font-semibold select-none"
        style={{ color: s.text, fontSize: `${Math.max(11, size * 0.145)}px` }}
      >
        {label}
      </span>
    </motion.button>
  )
}
