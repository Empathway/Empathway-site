import { create } from 'zustand'

/* ============================================================
   EMPATHWAY — GLOBAL ZUSTAND STORE
   ============================================================ */

// --- Types ---

export type MoodType =
  | 'neutral'
  | 'anxious'
  | 'sad'
  | 'hopeful'
  | 'tired'
  | 'angry'
  | 'curious'
  | 'overwhelmed'
  | 'grateful'

export type MoodColor = {
  primary: string
  secondary: string
  glow: string
}

const MOOD_COLORS: Record<MoodType, MoodColor> = {
  neutral:     { primary: '#4A7BF7', secondary: '#7B61FF', glow: 'rgba(74,123,247,0.3)' },
  anxious:     { primary: '#FF7B9C', secondary: '#7B61FF', glow: 'rgba(255,123,156,0.3)' },
  sad:         { primary: '#4A7BF7', secondary: '#1A1A3E', glow: 'rgba(74,123,247,0.2)' },
  hopeful:     { primary: '#00E5FF', secondary: '#4A7BF7', glow: 'rgba(0,229,255,0.3)' },
  tired:       { primary: '#7B61FF', secondary: '#0D0D2B', glow: 'rgba(123,97,255,0.2)' },
  angry:       { primary: '#FF7B9C', secondary: '#FF4444', glow: 'rgba(255,123,156,0.4)' },
  curious:     { primary: '#00E5FF', secondary: '#7B61FF', glow: 'rgba(0,229,255,0.35)' },
  overwhelmed: { primary: '#C0C8FF', secondary: '#7B61FF', glow: 'rgba(192,200,255,0.25)' },
  grateful:    { primary: '#FF7B9C', secondary: '#00E5FF', glow: 'rgba(255,123,156,0.35)' },
}

// --- Store Interface ---

interface AppState {
  // Mood system
  currentMood: MoodType
  moodColor: MoodColor
  setMood: (mood: MoodType) => void

  // Scroll progress (0–1)
  scrollProgress: number
  setScrollProgress: (progress: number) => void

  // Navigation
  navVisible: boolean
  setNavVisible: (visible: boolean) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void

  // Cursor
  cursorVariant: 'default' | 'hover' | 'click' | 'text'
  setCursorVariant: (variant: AppState['cursorVariant']) => void

  // Chat
  chatMessages: ChatMessage[]
  addChatMessage: (message: ChatMessage) => void
  clearChat: () => void
  chatMoodScore: number
  setChatMoodScore: (score: number) => void

  // Audio
  ambientAudioEnabled: boolean
  toggleAmbientAudio: () => void

  // Page loading
  isPageLoading: boolean
  setPageLoading: (loading: boolean) => void
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  mood?: MoodType
}

// --- Store ---

export const useAppStore = create<AppState>((set) => ({
  // Mood
  currentMood: 'neutral',
  moodColor: MOOD_COLORS['neutral'],
  setMood: (mood) =>
    set({ currentMood: mood, moodColor: MOOD_COLORS[mood] }),

  // Scroll
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),

  // Navigation
  navVisible: true,
  setNavVisible: (visible) => set({ navVisible: visible }),
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

  // Cursor
  cursorVariant: 'default',
  setCursorVariant: (variant) => set({ cursorVariant: variant }),

  // Chat
  chatMessages: [],
  addChatMessage: (message) =>
    set((state) => ({ chatMessages: [...state.chatMessages, message] })),
  clearChat: () => set({ chatMessages: [] }),
  chatMoodScore: 50,
  setChatMoodScore: (score) => set({ chatMoodScore: score }),

  // Audio
  ambientAudioEnabled: false,
  toggleAmbientAudio: () =>
    set((state) => ({ ambientAudioEnabled: !state.ambientAudioEnabled })),

  // Loading
  isPageLoading: true,
  setPageLoading: (loading) => set({ isPageLoading: loading }),
}))

// --- Selector helpers (prevents unnecessary re-renders) ---

export const useMood = () => useAppStore((s) => s.currentMood)
export const useMoodColor = () => useAppStore((s) => s.moodColor)
export const useScrollProgress = () => useAppStore((s) => s.scrollProgress)
export const useCursorVariant = () => useAppStore((s) => s.cursorVariant)
export const useChatMessages = () => useAppStore((s) => s.chatMessages)
export const useAudioEnabled = () => useAppStore((s) => s.ambientAudioEnabled)