'use client'

import { useState, useCallback } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { processMessage } from '@/lib/chatbot/rules'
import MessageList from '@/components/chat/MessageList'
import InputBar from '@/components/chat/InputBar'
import type { ChatMessage } from '@/store/useAppStore'

const WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: "Hey. I'm here. What's on your mind?",
  timestamp: Date.now(),
}

export default function ChatPage() {
  const { addChatMessage, setMood, setChatMoodScore, chatMoodScore, moodColor } = useAppStore()
  const [isTyping, setIsTyping] = useState(false)
  const [isCrisis, setIsCrisis] = useState(false)
  const [initialised, setInitialised] = useState(false)

  const initChat = useCallback((node: HTMLDivElement | null) => {
    if (node && !initialised) {
      addChatMessage(WELCOME)
      setInitialised(true)
    }
  }, [addChatMessage, initialised])

  const handleSend = useCallback((text: string) => {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    }
    addChatMessage(userMsg)
    setIsTyping(true)

    setTimeout(() => {
      const result = processMessage(text, chatMoodScore)
      const newScore = Math.max(0, Math.min(100, chatMoodScore + result.moodScoreDelta))

      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: result.response,
        timestamp: Date.now(),
        mood: result.mood,
      }

      addChatMessage(aiMsg)
      setMood(result.mood)
      setChatMoodScore(newScore)
      setIsTyping(false)
      if (result.isCrisis) setIsCrisis(true)
    }, 900 + Math.random() * 600)
  }, [addChatMessage, chatMoodScore, setMood, setChatMoodScore])

  return (
    <div
      className="flex h-svh pt-20"
      style={{ background: 'var(--color-paper)' }}
    >
      {/* Left decorative panel */}
      <div
        className="relative hidden lg:flex flex-col justify-center items-center flex-shrink-0 px-8"
        style={{ width: '36%', background: 'var(--color-paper-aged)', borderRight: '1px solid rgba(26,18,6,0.08)' }}
        aria-hidden="true"
      >
        {/* Ruled lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, rgba(26,18,6,0.04) 27px, rgba(26,18,6,0.04) 28px)',
          }}
        />
        {/* Red margin line */}
        <div className="absolute top-0 bottom-0" style={{ left: '18%', width: 1, background: 'rgba(200,55,60,0.2)' }} />

        <div className="relative z-10 text-center space-y-6">
          <p
            className="font-handwritten"
            style={{ fontSize: '2rem', color: 'var(--color-ink)', opacity: 0.15 }}
          >
            ♡
          </p>
          <p className="font-serif italic text-lg" style={{ color: 'var(--color-ink-muted)', lineHeight: 1.7, maxWidth: 220 }}>
            &ldquo;You don&apos;t have to be okay to reach out.&rdquo;
          </p>
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: moodColor.primary || 'var(--color-pencil)', opacity: 0.6 }}>
            Listening...
          </p>
        </div>
      </div>

      {/* Right chat panel */}
      <div
        ref={initChat}
        className="flex flex-col flex-1 min-w-0"
        style={{
          borderLeft: '1px solid rgba(26,18,6,0.06)',
          background: 'var(--color-paper-white)',
        }}
      >
        {/* Header */}
        <div
          className="px-6 py-4 flex items-center justify-between flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(26,18,6,0.08)', background: 'var(--color-paper-white)' }}
        >
          <div>
            <h1 className="font-display text-lg font-semibold" style={{ color: 'var(--color-ink)' }}>
              AI Companion
            </h1>
            <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--color-pencil)', opacity: 0.7 }}>
              Always here · Always safe
            </p>
          </div>
          <span
            className="flex items-center gap-1.5 font-mono text-[11px]"
            style={{ color: 'var(--color-cyan)', opacity: 0.8 }}
          >
            <span className="block w-2 h-2 rounded-full" style={{ background: 'var(--color-cyan)', animation: 'breathe 2s ease-in-out infinite' }} />
            Online
          </span>
        </div>

        {/* Crisis banner */}
        {isCrisis && (
          <div
            className="px-6 py-3 text-sm font-body"
            style={{
              background: 'rgba(200,55,60,0.08)',
              borderBottom: '1px solid rgba(200,55,60,0.2)',
              color: 'var(--color-red-pen)',
            }}
            role="alert"
            aria-live="assertive"
          >
            <strong>You&apos;re not alone.</strong> Crisis support is always available — see the message below.
          </div>
        )}

        <MessageList isTyping={isTyping} />
        <InputBar onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  )
}
