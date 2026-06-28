'use client'

import { useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useChatMessages } from '@/store/useAppStore'
import ChatBubble from './ChatBubble'
import TypingIndicator from './TypingIndicator'

interface MessageListProps {
  isTyping: boolean
}

export default function MessageList({ isTyping }: MessageListProps) {
  const messages = useChatMessages()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  return (
    <div
      className="flex-1 overflow-y-auto px-4 py-6 space-y-4"
      role="log"
      aria-label="Conversation"
      aria-live="polite"
    >
      {messages.length === 0 && (
        <div className="flex items-center justify-center h-full">
          <p
            className="font-handwritten text-xl text-center"
            style={{ color: 'var(--color-pencil)', opacity: 0.5 }}
          >
            Start wherever feels right.
          </p>
        </div>
      )}

      <AnimatePresence initial={false}>
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
        {isTyping && <TypingIndicator key="typing" />}
      </AnimatePresence>

      <div ref={bottomRef} aria-hidden="true" />
    </div>
  )
}
