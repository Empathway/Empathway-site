'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'

interface InputBarProps {
  onSend: (text: string) => void
  disabled?: boolean
}

export default function InputBar({ onSend, disabled }: InputBarProps) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const { setCursorVariant } = useAppStore()
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = () => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }

  return (
    <div
      className="px-4 py-4"
      style={{ borderTop: '1px solid rgba(26,18,6,0.08)' }}
    >
      <motion.div
        animate={{
          boxShadow: focused
            ? '0 0 0 2px var(--color-red-pen)'
            : '0 0 0 1px rgba(26,18,6,0.1)',
        }}
        transition={{ duration: 0.2 }}
        className="flex items-end gap-3 rounded-sm px-4 py-3"
        style={{ background: 'var(--color-paper)', border: '1px solid rgba(26,18,6,0.12)' }}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          onFocus={() => { setFocused(true); setCursorVariant('text') }}
          onBlur={() => { setFocused(false); setCursorVariant('default') }}
          placeholder="Say anything..."
          rows={1}
          disabled={disabled}
          className="flex-1 resize-none bg-transparent font-body text-sm outline-none placeholder:opacity-30"
          style={{
            color: 'var(--color-ink)',
            caretColor: 'var(--color-red-pen)',
            maxHeight: 120,
            lineHeight: '1.6',
          }}
          aria-label="Message input"
        />
        <button
          onClick={handleSubmit}
          disabled={!value.trim() || disabled}
          onMouseEnter={() => setCursorVariant('hover')}
          onMouseLeave={() => setCursorVariant('default')}
          className="flex-shrink-0 w-9 h-9 flex items-center justify-center transition-all duration-200 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-red-pen)]"
          style={{
            background: 'var(--color-ink)',
            borderRadius: '3px',
          }}
          aria-label="Send message"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 8L14 2L10 8L14 14L2 8Z" fill="white" />
          </svg>
        </button>
      </motion.div>
      <p className="font-mono text-[10px] mt-2 text-center" style={{ color: 'var(--color-pencil)', opacity: 0.4 }}>
        Press Enter to send · Shift+Enter for new line
      </p>
    </div>
  )
}
