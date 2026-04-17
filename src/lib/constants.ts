import { EmotionType, SourceType, CollectionTheme } from './types'

export const APP_CONFIG = {
  name: 'Memory Atlas',
  tagline: 'Rediscover forgotten memories, ideas, and connections in a living constellation',
  description: 'Transform your scattered digital memories into a beautiful, searchable constellation of connected moments.',
  version: '1.0.0',
  author: 'Aryan Choudhary',
  email: 'aryancta@gmail.com'
}

export const EMOTIONS: Record<EmotionType, { label: string; color: string; description: string }> = {
  inspired: {
    label: 'Inspired',
    color: '#06E7F7',
    description: 'Moments of creative breakthrough and motivation'
  },
  nostalgic: {
    label: 'Nostalgic', 
    color: '#F59E0B',
    description: 'Warm memories from the past'
  },
  anxious: {
    label: 'Anxious',
    color: '#EF4444',
    description: 'Moments of worry or stress'
  },
  excited: {
    label: 'Excited',
    color: '#EC4899',
    description: 'High-energy, enthusiastic moments'
  },
  calm: {
    label: 'Calm',
    color: '#8B5CF6',
    description: 'Peaceful, centered experiences'
  },
  happy: {
    label: 'Happy',
    color: '#10B981',
    description: 'Joyful, uplifting moments'
  },
  reflective: {
    label: 'Reflective',
    color: '#6366F1',
    description: 'Thoughtful, contemplative experiences'
  },
  creative: {
    label: 'Creative',
    color: '#EC4899',
    description: 'Artistic and imaginative moments'
  },
  peaceful: {
    label: 'Peaceful',
    color: '#10B981',
    description: 'Serene, harmonious experiences'
  },
  warm: {
    label: 'Warm',
    color: '#F59E0B',
    description: 'Comforting, affectionate moments'
  },
  collaborative: {
    label: 'Collaborative',
    color: '#8B5CF6',
    description: 'Working together and sharing ideas'
  }
}

export const SOURCE_TYPES: SourceType[] = [
  {
    id: 'notes',
    label: 'Notes & Ideas',
    description: 'Personal notes, journal entries, and quick thoughts',
    icon: 'FileText',
    color: '#06E7F7',
    enabled: true
  },
  {
    id: 'photos',
    label: 'Photos & Images',
    description: 'Visual memories from your camera roll and albums',
    icon: 'Camera',
    color: '#EC4899',
    enabled: true
  },
  {
    id: 'messages',
    label: 'Messages & Chats',
    description: 'Conversations from texts, emails, and social apps',
    icon: 'MessageCircle',
    color: '#10B981',
    enabled: true
  },
  {
    id: 'bookmarks',
    label: 'Bookmarks & Links',
    description: 'Saved articles, websites, and interesting links',
    icon: 'Bookmark',
    color: '#8B5CF6',
    enabled: true
  },
  {
    id: 'calendar',
    label: 'Calendar & Events',
    description: 'Important dates, meetings, and scheduled moments',
    icon: 'Calendar',
    color: '#F59E0B',
    enabled: true
  },
  {
    id: 'social',
    label: 'Social Posts',
    description: 'Posts, stories, and social media highlights',
    icon: 'Share2',
    color: '#6366F1',
    enabled: false
  }
]

export const COLLECTION_THEMES: Record<CollectionTheme, { 
  label: string
  color: string
  description: string
  emoji: string 
}> = {
  inspiration: {
    label: 'Inspiration',
    color: '#06E7F7', 
    description: 'Ideas and moments that sparked creativity',
    emoji: '✨'
  },
  friendship: {
    label: 'Friendship',
    color: '#EC4899',
    description: 'Connections and adventures with friends',
    emoji: '👥'
  },
  family: {
    label: 'Family',
    color: '#F59E0B',
    description: 'Precious moments with loved ones',
    emoji: '❤️'
  },
  growth: {
    label: 'Growth',
    color: '#8B5CF6',
    description: 'Learning experiences and personal development',
    emoji: '🌱'
  },
  creativity: {
    label: 'Creativity',
    color: '#EC4899',
    description: 'Artistic projects and creative expressions',
    emoji: '🎨'
  },
  adventure: {
    label: 'Adventure',
    color: '#10B981',
    description: 'Travels, exploration, and new experiences',
    emoji: '🗺️'
  },
  learning: {
    label: 'Learning',
    color: '#6366F1',
    description: 'Educational moments and skill development',
    emoji: '📚'
  }
}

export const SEARCH_SUGGESTIONS = [
  "that idea I had when I felt stuck",
  "photos with Maya from last summer", 
  "conversations about the future",
  "moments that made me laugh",
  "times when I felt inspired",
  "family stories I want to remember",
  "creative breakthroughs",
  "adventures with friends",
  "learning something new",
  "quiet moments of reflection"
]

export const PATTERN_TYPES = {
  'recurring-person': {
    label: 'Recurring Person',
    description: 'Someone who appears frequently in your memories',
    icon: 'User'
  },
  'inspiration-spike': {
    label: 'Creative Peak',
    description: 'Period of high creative or productive activity',
    icon: 'Zap'
  },
  'emotional-shift': {
    label: 'Emotional Journey',
    description: 'Notable change in emotional patterns over time',
    icon: 'TrendingUp'
  },
  'location-cluster': {
    label: 'Special Place',
    description: 'Memories centered around a meaningful location',
    icon: 'MapPin'
  },
  'skill-development': {
    label: 'Learning Arc',
    description: 'Progress in developing a new skill or knowledge area',
    icon: 'BookOpen'
  }
}

export const COSMIC_COLORS = {
  deep: '#0A0B1E',
  midnight: '#0F1123',
  space: '#1A1B3A', 
  nebula: '#2A2F5A',
  aurora: {
    cyan: '#06E7F7',
    violet: '#8B5CF6',
    magenta: '#EC4899',
    indigo: '#6366F1'
  }
}

export const DEMO_CONFIG = {
  onboardingSteps: [
    {
      title: 'Welcome to Memory Atlas',
      description: 'Discover your forgotten memories through an intelligent constellation of connections.',
      image: '/hero-constellation.svg'
    },
    {
      title: 'Choose Your Sources',
      description: 'Select the types of content you want to rediscover and explore.',
      image: null
    },
    {
      title: 'Import Your Universe',
      description: 'We\'ll organize your memories into a searchable constellation.',
      image: null
    }
  ],
  
  importSimulation: {
    totalSteps: 5,
    stepDuration: 800,
    steps: [
      { label: 'Connecting to your notes...', count: 127 },
      { label: 'Processing photos and images...', count: 1843 },
      { label: 'Analyzing conversations...', count: 592 },
      { label: 'Organizing bookmarks...', count: 234 },
      { label: 'Building your constellation...', count: null }
    ]
  }
}

export const TIMELINE_PERIODS = [
  { label: 'Last week', days: 7 },
  { label: 'Last month', days: 30 },
  { label: 'Last 3 months', days: 90 },
  { label: 'Last year', days: 365 },
  { label: 'All time', days: null }
]

export const SHARE_STYLES = [
  {
    id: 'minimal',
    label: 'Minimal',
    description: 'Clean and simple design with focus on content'
  },
  {
    id: 'cosmic',
    label: 'Cosmic',
    description: 'Dark theme with constellation-inspired visuals'  
  },
  {
    id: 'warm',
    label: 'Warm',
    description: 'Cozy palette emphasizing emotional connections'
  },
  {
    id: 'professional', 
    label: 'Professional',
    description: 'Polished layout suitable for sharing publicly'
  }
]

export const API_ENDPOINTS = {
  memories: '/api/memories',
  collections: '/api/collections', 
  search: '/api/search',
  clusters: '/api/clusters',
  timeline: '/api/timeline',
  share: '/api/share',
  health: '/api/health',
  demo: {
    reset: '/api/demo/reset'
  }
} as const

export const UI_CONSTANTS = {
  constellationCanvas: {
    defaultZoom: 1,
    minZoom: 0.5,
    maxZoom: 3,
    nodeRadius: {
      min: 8,
      max: 24,
      default: 12
    },
    connectionOpacity: {
      inactive: 0.2,
      active: 0.8
    }
  },
  
  animation: {
    duration: {
      fast: 200,
      normal: 300,
      slow: 500
    },
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
  },
  
  breakpoints: {
    sm: 640,
    md: 768, 
    lg: 1024,
    xl: 1280
  }
}