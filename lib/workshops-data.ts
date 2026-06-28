export type WorkshopCategory = 'anxiety' | 'grief' | 'identity' | 'relationships' | 'burnout' | 'mindfulness'

export interface Workshop {
  id: string
  title: string
  description: string
  category: WorkshopCategory
  facilitator: string
  date: string
  duration: string
  spots: number
  tags: string[]
  featured?: boolean
}

export const WORKSHOPS: Workshop[] = [
  {
    id: 'w1',
    title: 'Sitting with Anxiety',
    description: 'A gentle workshop on understanding what anxiety is trying to protect you from, and practical tools for when it feels too loud.',
    category: 'anxiety',
    facilitator: 'Dr. Priya K.',
    date: 'Saturday, 12 July',
    duration: '90 min',
    spots: 8,
    tags: ['anxiety', 'coping', 'nervous system'],
    featured: true,
  },
  {
    id: 'w2',
    title: 'Grief Isn\'t Linear',
    description: 'Loss comes in many forms. This workshop explores grief without timelines or rules — just space to feel what\'s real.',
    category: 'grief',
    facilitator: 'Meera R.',
    date: 'Sunday, 13 July',
    duration: '2 hours',
    spots: 6,
    tags: ['grief', 'loss', 'healing'],
  },
  {
    id: 'w3',
    title: 'Who Am I, Really?',
    description: 'A reflective session on identity — who we perform versus who we are, and what it costs us to blur that line.',
    category: 'identity',
    facilitator: 'Arjun S.',
    date: 'Wednesday, 16 July',
    duration: '75 min',
    spots: 10,
    tags: ['identity', 'self-worth', 'authenticity'],
  },
  {
    id: 'w4',
    title: 'When Relationships Hurt',
    description: 'Understanding attachment patterns, how we love, and why some relationships feel so hard to leave even when they hurt.',
    category: 'relationships',
    facilitator: 'Dr. Priya K.',
    date: 'Friday, 18 July',
    duration: '90 min',
    spots: 8,
    tags: ['relationships', 'attachment', 'boundaries'],
    featured: true,
  },
  {
    id: 'w5',
    title: 'Burnout Recovery Room',
    description: 'For those running on empty. Learn to recognise burnout stages, set boundaries at work, and rebuild energy sustainably.',
    category: 'burnout',
    facilitator: 'Nisha T.',
    date: 'Monday, 21 July',
    duration: '60 min',
    spots: 12,
    tags: ['burnout', 'work', 'boundaries', 'rest'],
  },
  {
    id: 'w6',
    title: 'Mindfulness Without the Hype',
    description: 'A no-nonsense introduction to mindfulness that works for anxious, scattered, or skeptical minds.',
    category: 'mindfulness',
    facilitator: 'Arjun S.',
    date: 'Thursday, 24 July',
    duration: '60 min',
    spots: 15,
    tags: ['mindfulness', 'meditation', 'focus'],
  },
]

export const CATEGORIES: { value: WorkshopCategory | 'all'; label: string }[] = [
  { value: 'all',           label: 'All' },
  { value: 'anxiety',       label: 'Anxiety' },
  { value: 'grief',         label: 'Grief' },
  { value: 'identity',      label: 'Identity' },
  { value: 'relationships', label: 'Relationships' },
  { value: 'burnout',       label: 'Burnout' },
  { value: 'mindfulness',   label: 'Mindfulness' },
]
