'use client'

import { motion } from 'framer-motion'
import type { ChatMessage } from '@/store/useAppStore'

interface ChatBubbleProps {
  message: ChatMessage
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className="max-w-[80%] rounded-2xl px-5 py-3.5"
        style={
          isUser
            ? {
                background: 'var(--color-ink)',
                color: 'var(--color-paper-white)',
                borderBottomRightRadius: 4,
                boxShadow: '2px 3px 12px rgba(26,18,6,0.2)',
              }
            : {
                background: 'var(--color-paper-white)',
                border: '1px solid rgba(26,18,6,0.1)',
                color: 'var(--color-ink)',
                borderBottomLeftRadius: 4,
                boxShadow: '2px 3px 10px rgba(26,18,6,0.1)',
              }
        }
      >
        <p
          className="font-body text-sm leading-relaxed whitespace-pre-wrap"
          style={{ color: 'inherit' }}
          dangerouslySetInnerHTML={{ __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }}
        />
        <time
          dateTime={new Date(message.timestamp).toISOString()}
          className="block font-mono text-[10px] mt-1.5 opacity-40"
        >
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </time>
      </div>
    </motion.div>
  )
}
