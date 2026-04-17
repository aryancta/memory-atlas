import { format, formatDistance, formatRelative } from 'date-fns'

export function formatMemoryDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const daysDiff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
  
  if (daysDiff === 0) return 'Today'
  if (daysDiff === 1) return 'Yesterday'
  if (daysDiff < 7) return format(d, 'EEEE') // Day of week
  if (daysDiff < 365) return format(d, 'MMM d') // Month day
  return format(d, 'MMM d, yyyy') // Full date
}

export function formatTimeAgo(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return formatDistance(d, new Date(), { addSuffix: true })
}

export function formatCollectionStats(memoryCount: number, createdAt: Date): string {
  const timeAgo = formatTimeAgo(createdAt)
  const memoryText = memoryCount === 1 ? 'memory' : 'memories'
  return `${memoryCount} ${memoryText} • Created ${timeAgo}`
}

export function formatSearchSummary(totalResults: number, query: string): string {
  if (totalResults === 0) {
    return `No memories found for "${query}"`
  }
  
  const resultText = totalResults === 1 ? 'memory' : 'memories'
  return `Found ${totalResults} ${resultText} for "${query}"`
}

export function formatImportanceScore(score: number): string {
  if (score >= 90) return 'Very High'
  if (score >= 75) return 'High'
  if (score >= 50) return 'Medium'
  if (score >= 25) return 'Low'
  return 'Very Low'
}

export function formatPeopleList(people: string[]): string {
  if (people.length === 0) return ''
  if (people.length === 1) return people[0]
  if (people.length === 2) return `${people[0]} and ${people[1]}`
  if (people.length === 3) return `${people[0]}, ${people[1]} and ${people[2]}`
  return `${people[0]}, ${people[1]} and ${people.length - 2} others`
}

export function formatTagsList(tags: string[], maxTags = 3): string {
  if (tags.length === 0) return ''
  if (tags.length <= maxTags) return tags.join(', ')
  const visibleTags = tags.slice(0, maxTags)
  const remainingCount = tags.length - maxTags
  return `${visibleTags.join(', ')} +${remainingCount} more`
}

export function formatClusterSummary(memoryCount: number, peopleCount: number): string {
  const memoryText = memoryCount === 1 ? 'memory' : 'memories'
  const peopleText = peopleCount === 0 ? '' : peopleCount === 1 ? ' • 1 person' : ` • ${peopleCount} people`
  return `${memoryCount} ${memoryText}${peopleText}`
}

export function formatShareTitle(collectionName?: string, memoryCount?: number): string {
  if (collectionName) {
    return collectionName
  }
  if (memoryCount) {
    const memoryText = memoryCount === 1 ? 'Memory' : 'Memories'
    return `${memoryCount} ${memoryText}`
  }
  return 'Memory Story'
}

export function formatTimelineLabel(startDate: Date, endDate: Date): string {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate
  
  const sameYear = start.getFullYear() === end.getFullYear()
  const sameMonth = sameYear && start.getMonth() === end.getMonth()
  
  if (sameMonth) {
    return format(start, 'MMMM yyyy')
  }
  
  if (sameYear) {
    return `${format(start, 'MMM')} - ${format(end, 'MMM yyyy')}`
  }
  
  return `${format(start, 'MMM yyyy')} - ${format(end, 'MMM yyyy')}`
}

export function formatFileSize(bytes: number): string {
  const sizes = ['B', 'KB', 'MB', 'GB']
  if (bytes === 0) return '0 B'
  
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  const size = bytes / Math.pow(1024, i)
  
  return `${size.toFixed(1)} ${sizes[i]}`
}