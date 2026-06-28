import { pickResponse, type ResponseCategory } from './responses'
import type { MoodType } from '@/store/useAppStore'

interface RuleResult {
  response: string
  category: ResponseCategory
  mood: MoodType
  moodScoreDelta: number
  isCrisis: boolean
}

const CRISIS_KEYWORDS = [
  'suicide', 'suicidal', 'kill myself', 'end my life', 'want to die',
  'hurt myself', 'self harm', 'self-harm', 'cutting myself', 'not want to be here',
  "can't go on", 'no reason to live', 'ending it',
]

const KEYWORD_MAP: Array<{ patterns: string[]; category: ResponseCategory; mood: MoodType; delta: number }> = [
  {
    patterns: ['hello', 'hi', 'hey', 'start', 'begin', 'hiya'],
    category: 'greeting', mood: 'neutral', delta: 0,
  },
  {
    patterns: ['anxious', 'anxiety', 'panic', 'panicking', 'heart racing', 'cant breathe', "can't breathe", 'worry', 'worried', 'nervous', 'scared'],
    category: 'grounding', mood: 'anxious', delta: -5,
  },
  {
    patterns: ['sad', 'crying', 'cry', 'tears', 'depressed', 'depression', 'empty', 'hopeless', 'worthless', 'numb'],
    category: 'validation', mood: 'sad', delta: -8,
  },
  {
    patterns: ['angry', 'anger', 'rage', 'furious', 'hate', 'frustrated', 'annoyed', 'pissed'],
    category: 'validation', mood: 'angry', delta: -4,
  },
  {
    patterns: ['tired', 'exhausted', 'burnout', 'drained', 'no energy', 'sleep', 'cant sleep', "can't sleep"],
    category: 'grounding', mood: 'tired', delta: -3,
  },
  {
    patterns: ['overwhelmed', 'too much', 'cant cope', "can't cope", 'falling apart', 'breaking down', 'losing it'],
    category: 'grounding', mood: 'overwhelmed', delta: -8,
  },
  {
    patterns: ['curious', 'wondering', 'question', 'what if', 'thinking about'],
    category: 'curiosity', mood: 'curious', delta: 3,
  },
  {
    patterns: ['hopeful', 'better', 'improving', 'good day', 'grateful', 'thankful', 'happy', 'excited'],
    category: 'hope', mood: 'hopeful', delta: 10,
  },
  {
    patterns: ['grateful', 'gratitude', 'appreciate', 'blessed', 'thankful'],
    category: 'hope', mood: 'grateful', delta: 12,
  },
  {
    patterns: ['therapy', 'therapist', 'counsellor', 'counseling', 'psychiatrist', 'medication'],
    category: 'redirect', mood: 'neutral', delta: 2,
  },
]

export function processMessage(text: string, currentScore: number): RuleResult {
  const lower = text.toLowerCase()

  // Crisis detection — highest priority
  const isCrisis = CRISIS_KEYWORDS.some((kw) => lower.includes(kw))
  if (isCrisis) {
    return {
      response: pickResponse('crisis'),
      category: 'crisis',
      mood: 'overwhelmed',
      moodScoreDelta: -15,
      isCrisis: true,
    }
  }

  // Keyword matching
  for (const rule of KEYWORD_MAP) {
    if (rule.patterns.some((p) => lower.includes(p))) {
      return {
        response: pickResponse(rule.category),
        category: rule.category,
        mood: rule.mood,
        moodScoreDelta: rule.delta,
        isCrisis: false,
      }
    }
  }

  // Sentiment fallback: long message = probably distressed
  if (text.length > 120) {
    return {
      response: pickResponse('validation'),
      category: 'validation',
      mood: 'neutral',
      moodScoreDelta: -2,
      isCrisis: false,
    }
  }

  return {
    response: pickResponse('unknown'),
    category: 'unknown',
    mood: 'neutral',
    moodScoreDelta: 0,
    isCrisis: false,
  }
}
