'use client'

import { motion } from 'framer-motion'

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3 }}
      className="flex justify-start"
    >
      <div
        className="flex items-center gap-1.5 px-5 py-3.5 rounded-2xl"
        style={{
          background: 'var(--color-paper-white)',
          border: '1px solid rgba(26,18,6,0.1)',
          boxShadow: '2px 3px 10px rgba(26,18,6,0.08)',
          borderBottomLeftRadius: 4,
        }}
        aria-label="Companion is typing"
        aria-live="polite"
      >
        {[0, 0.18, 0.36].map((delay, i) => (
          <motion.span
            key={i}
            className="block rounded-full"
            style={{ width: 7, height: 7, background: 'var(--color-ink)', opacity: 0.5 }}
            animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.9, delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </motion.div>
  )
}
