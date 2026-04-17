import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string, style: 'short' | 'medium' | 'long' | 'relative' = 'medium'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  
  if (style === 'relative') {
    return formatRelativeDate(d)
  }
  
  const options: Intl.DateTimeFormatOptions = {
    short: { month: 'short', day: 'numeric' },
    medium: { month: 'short', day: 'numeric', year: 'numeric' },
    long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }
  }
  
  return d.toLocaleDateString('en-US', options[style])
}

export function formatRelativeDate(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffMinutes = Math.floor(diffMs / (1000 * 60))
  
  if (diffMinutes < 1) return 'Just now'
  if (diffMinutes < 60) return `${diffMinutes}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`
  return `${Math.floor(diffDays / 365)}y ago`
}

export function formatMemoryCount(count: number): string {
  if (count === 0) return 'No memories'
  if (count === 1) return '1 memory'
  if (count < 1000) return `${count} memories`
  if (count < 1000000) return `${(count / 1000).toFixed(1)}K memories`
  return `${(count / 1000000).toFixed(1)}M memories`
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export function getEmotionColor(emotion: string): string {
  const emotionColors: Record<string, string> = {
    inspired: '#06E7F7',
    nostalgic: '#F59E0B',
    anxious: '#EF4444', 
    excited: '#EC4899',
    calm: '#8B5CF6',
    happy: '#10B981',
    reflective: '#6366F1',
    creative: '#EC4899',
    peaceful: '#10B981',
    warm: '#F59E0B',
    collaborative: '#8B5CF6'
  }
  return emotionColors[emotion] || '#8B5CF6'
}

export function getSourceTypeColor(sourceType: string): string {
  const sourceColors: Record<string, string> = {
    notes: '#06E7F7',
    photos: '#EC4899', 
    messages: '#10B981',
    bookmarks: '#8B5CF6',
    calendar: '#F59E0B',
    social: '#6366F1'
  }
  return sourceColors[sourceType] || '#8B5CF6'
}

export function generateConstellationPosition(index: number, total: number, clusterId?: string): { x: number; y: number } {
  // Use golden ratio spiral for natural distribution
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  
  if (clusterId) {
    // Cluster-based positioning with some randomness
    const clusterHash = Array.from(clusterId).reduce((a, b) => a + b.charCodeAt(0), 0)
    const clusterX = 0.2 + (clusterHash % 60) / 100 // 0.2 to 0.8
    const clusterY = 0.2 + ((clusterHash * 7) % 60) / 100
    
    // Add small offset for cluster members
    const memberAngle = (index / total) * 2 * Math.PI
    const memberRadius = 0.05 + (index / total) * 0.1
    
    return {
      x: Math.max(0.1, Math.min(0.9, clusterX + Math.cos(memberAngle) * memberRadius)),
      y: Math.max(0.1, Math.min(0.9, clusterY + Math.sin(memberAngle) * memberRadius))
    }
  }
  
  // Global spiral positioning
  const radius = Math.sqrt(index) * 0.1
  const angle = index * goldenAngle
  
  const x = 0.5 + radius * Math.cos(angle)
  const y = 0.5 + radius * Math.sin(angle)
  
  return {
    x: Math.max(0.1, Math.min(0.9, x)),
    y: Math.max(0.1, Math.min(0.9, y))
  }
}

export function calculateNodeRadius(importance: number, baseRadius = 12): number {
  const minRadius = 8
  const maxRadius = 24
  const normalizedImportance = importance / 100
  return minRadius + (maxRadius - minRadius) * normalizedImportance
}

export function generateMemoryId(): string {
  return 'mem_' + Math.random().toString(36).substr(2, 9)
}

export function generateCollectionId(): string {
  return 'col_' + Math.random().toString(36).substr(2, 9)
}

export function parseJsonSafe<T>(jsonString: string, fallback: T): T {
  try {
    return JSON.parse(jsonString) as T
  } catch {
    return fallback
  }
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

export function getContrastColor(hexColor: string): string {
  // Convert hex to RGB
  const hex = hexColor.replace('#', '')
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)  
  const b = parseInt(hex.substr(4, 2), 16)
  
  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  
  return luminance > 0.5 ? '#000000' : '#FFFFFF'
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function capitalizeFirst(text: string): string {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}