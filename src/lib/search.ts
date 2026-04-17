import { Memory, Cluster, MemoryNode, Edge, SearchResult, SearchFilters } from './types'
import { parseJsonSafe, generateConstellationPosition } from './utils'
import { db } from './db'

export async function searchMemories(
  query: string,
  filters: SearchFilters = {}
): Promise<SearchResult> {
  try {
    // Build where clause for Prisma query
    const where: any = {}
    
    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { content: { contains: query, mode: 'insensitive' } },
        { embeddingHint: { contains: query, mode: 'insensitive' } }
      ]
    }
    
    if (filters.emotion && filters.emotion.length > 0) {
      where.emotion = { in: filters.emotion }
    }
    
    if (filters.types && filters.types.length > 0) {
      where.sourceType = { in: filters.types }
    }
    
    if (filters.timeRange) {
      const [startDate, endDate] = filters.timeRange
      where.createdAt = {
        gte: startDate,
        lte: endDate
      }
    }
    
    // Execute search
    const memories = await db.memory.findMany({
      where,
      orderBy: [
        { importance: 'desc' },
        { createdAt: 'desc' }
      ],
      take: 50
    })
    
    // Convert database records to typed objects
    const typedMemories: Memory[] = memories.map(memory => ({
      ...memory,
      people: parseJsonSafe(memory.people, []),
      tags: parseJsonSafe(memory.tags, []),
      capturedAt: memory.capturedAt || undefined
    }))
    
    // Apply people filter on converted data
    let filteredMemories = typedMemories
    if (filters.people && filters.people.length > 0) {
      filteredMemories = typedMemories.filter(memory =>
        filters.people!.some(person =>
          memory.people.some(p => 
            p.toLowerCase().includes(person.toLowerCase())
          )
        )
      )
    }
    
    // Generate clusters based on semantic similarity
    const clusters = generateClusters(filteredMemories, query)
    
    // Create constellation nodes
    const nodes = generateConstellationNodes(filteredMemories, clusters)
    
    // Generate suggestions
    const suggestions = generateSuggestions(query, filteredMemories)
    
    // Create summary
    const summary = generateSearchSummary(query, filteredMemories, clusters)
    
    return {
      query,
      clusters,
      nodes,
      suggestions,
      summary,
      totalResults: filteredMemories.length
    }
    
  } catch (error) {
    console.error('Search error:', error)
    
    // Fallback to mock search if database fails
    return getMockSearchResult(query, filters)
  }
}

function generateClusters(memories: Memory[], query: string): Cluster[] {
  const clusters: Cluster[] = []
  const processedMemories = new Set<string>()
  
  // Group by emotion
  const emotionGroups = groupBy(memories, m => m.emotion || 'unknown')
  Object.entries(emotionGroups).forEach(([emotion, mems], index) => {
    if (mems.length >= 2) {
      const cluster: Cluster = {
        id: `cluster_emotion_${emotion}`,
        title: `${emotion.charAt(0).toUpperCase() + emotion.slice(1)} Moments`,
        summary: `Memories with ${emotion} emotional tone`,
        emotion,
        people: Array.from(new Set(mems.flatMap(m => m.people))),
        score: calculateClusterScore(mems, query),
        centerX: 0.2 + (index * 0.15) % 0.6,
        centerY: 0.2 + (index * 0.2) % 0.6,
        memories: mems
      }
      clusters.push(cluster)
      mems.forEach(m => processedMemories.add(m.id))
    }
  })
  
  // Group by people (for remaining memories)
  const remainingMemories = memories.filter(m => !processedMemories.has(m.id))
  const peopleGroups = groupByPeople(remainingMemories)
  
  Object.entries(peopleGroups).forEach(([person, mems], index) => {
    if (mems.length >= 2) {
      const cluster: Cluster = {
        id: `cluster_person_${person.toLowerCase().replace(/\s+/g, '_')}`,
        title: `Memories with ${person}`,
        summary: `Moments shared with ${person}`,
        emotion: 'collaborative',
        people: [person],
        score: calculateClusterScore(mems, query),
        centerX: 0.5 + (index * 0.1) % 0.4,
        centerY: 0.3 + (index * 0.15) % 0.4,
        memories: mems
      }
      clusters.push(cluster)
      mems.forEach(m => processedMemories.add(m.id))
    }
  })
  
  // Create a general cluster for remaining high-importance memories
  const highImportanceRemaining = memories.filter(
    m => !processedMemories.has(m.id) && m.importance >= 80
  )
  
  if (highImportanceRemaining.length >= 2) {
    clusters.push({
      id: 'cluster_important',
      title: 'Important Memories',
      summary: 'Your most significant moments',
      emotion: 'inspired',
      people: Array.from(new Set(highImportanceRemaining.flatMap(m => m.people))),
      score: 0.95,
      centerX: 0.7,
      centerY: 0.7,
      memories: highImportanceRemaining
    })
  }
  
  return clusters.sort((a, b) => b.score - a.score).slice(0, 6)
}

function generateConstellationNodes(memories: Memory[], clusters: Cluster[]): MemoryNode[] {
  const clusterMap = new Map<string, string>()
  
  // Map memories to clusters
  clusters.forEach(cluster => {
    cluster.memories?.forEach(memory => {
      clusterMap.set(memory.id, cluster.id)
    })
  })
  
  return memories.map((memory, index) => {
    const clusterId = clusterMap.get(memory.id)
    const position = generateConstellationPosition(index, memories.length, clusterId)
    
    return {
      id: memory.id,
      x: position.x,
      y: position.y,
      radius: 8 + (memory.importance / 100) * 16,
      memory,
      clusterId,
      connections: findConnections(memory, memories)
    }
  })
}

function findConnections(memory: Memory, allMemories: Memory[]): string[] {
  const connections: string[] = []
  
  for (const other of allMemories) {
    if (other.id === memory.id) continue
    
    let connectionScore = 0
    
    // Same people
    const sharedPeople = memory.people.filter(p => other.people.includes(p))
    connectionScore += sharedPeople.length * 0.3
    
    // Same emotion
    if (memory.emotion === other.emotion && memory.emotion) {
      connectionScore += 0.2
    }
    
    // Similar tags
    const sharedTags = memory.tags.filter(t => other.tags.includes(t))
    connectionScore += sharedTags.length * 0.1
    
    // Time proximity (same month)
    if (memory.createdAt && other.createdAt) {
      const timeDiff = Math.abs(memory.createdAt.getTime() - other.createdAt.getTime())
      const daysDiff = timeDiff / (1000 * 60 * 60 * 24)
      if (daysDiff <= 30) {
        connectionScore += 0.1
      }
    }
    
    if (connectionScore >= 0.3) {
      connections.push(other.id)
    }
  }
  
  return connections.slice(0, 3) // Limit connections to prevent clutter
}

function calculateClusterScore(memories: Memory[], query: string): number {
  let score = 0
  
  // Base score from memory count
  score += Math.min(memories.length / 10, 0.3)
  
  // Average importance
  const avgImportance = memories.reduce((sum, m) => sum + m.importance, 0) / memories.length
  score += (avgImportance / 100) * 0.4
  
  // Query relevance
  if (query) {
    const queryWords = query.toLowerCase().split(' ')
    let relevance = 0
    
    for (const memory of memories) {
      const text = `${memory.title} ${memory.content} ${memory.tags.join(' ')}`.toLowerCase()
      const matches = queryWords.filter(word => text.includes(word))
      relevance += matches.length / queryWords.length
    }
    
    score += (relevance / memories.length) * 0.3
  }
  
  return Math.min(score, 1)
}

function generateSuggestions(query: string, memories: Memory[]): string[] {
  const suggestions: string[] = []
  
  // Extract common people
  const allPeople = memories.flatMap(m => m.people)
  const peopleCount = countOccurrences(allPeople)
  const topPeople = Object.entries(peopleCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3)
    .map(([person]) => `memories with ${person}`)
  
  suggestions.push(...topPeople)
  
  // Extract common emotions
  const emotions = memories.map(m => m.emotion).filter(Boolean)
  const emotionCount = countOccurrences(emotions)
  const topEmotions = Object.entries(emotionCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 2)
    .map(([emotion]) => `${emotion} moments`)
  
  suggestions.push(...topEmotions)
  
  // Add generic suggestions
  suggestions.push(
    'recent conversations',
    'creative breakthroughs',
    'family memories'
  )
  
  return suggestions.slice(0, 6).filter(s => 
    !query || !s.toLowerCase().includes(query.toLowerCase())
  )
}

function generateSearchSummary(query: string, memories: Memory[], clusters: Cluster[]): string {
  if (memories.length === 0) {
    return query ? `No memories found for "${query}"` : 'No memories found'
  }
  
  const memoryText = memories.length === 1 ? 'memory' : 'memories'
  const clusterText = clusters.length === 1 ? 'group' : 'groups'
  
  if (query) {
    return `Found ${memories.length} ${memoryText} in ${clusters.length} ${clusterText} for "${query}"`
  }
  
  return `Showing ${memories.length} ${memoryText} organized in ${clusters.length} ${clusterText}`
}

// Helper functions
function groupBy<T, K extends string | number>(array: T[], keyFn: (item: T) => K): Record<K, T[]> {
  return array.reduce((groups, item) => {
    const key = keyFn(item)
    if (!groups[key]) {
      groups[key] = []
    }
    groups[key].push(item)
    return groups
  }, {} as Record<K, T[]>)
}

function groupByPeople(memories: Memory[]): Record<string, Memory[]> {
  const groups: Record<string, Memory[]> = {}
  
  for (const memory of memories) {
    for (const person of memory.people) {
      if (!groups[person]) {
        groups[person] = []
      }
      groups[person].push(memory)
    }
  }
  
  return groups
}

function countOccurrences<T extends string>(array: T[]): Record<T, number> {
  return array.reduce((counts, item) => {
    counts[item] = (counts[item] || 0) + 1
    return counts
  }, {} as Record<T, number>)
}

// Fallback mock search for when database is unavailable
function getMockSearchResult(query: string, filters: SearchFilters): SearchResult {
  const mockMemories: Memory[] = [
    {
      id: 'mem_001',
      title: 'Late night coding breakthrough',
      content: 'Finally figured out that recursive algorithm...',
      sourceType: 'notes',
      sourceLabel: 'Personal Notes',
      createdAt: new Date('2024-03-15T02:30:00Z'),
      people: ['Alex', 'Maya'],
      emotion: 'inspired',
      location: 'Home office',
      tags: ['coding', 'breakthrough'],
      importance: 85,
      color: '#06E7F7',
      isPinned: false
    }
  ]
  
  return {
    query,
    clusters: [],
    nodes: mockMemories.map((memory, index) => ({
      id: memory.id,
      x: 0.5,
      y: 0.5,
      radius: 12,
      memory,
      connections: []
    })),
    suggestions: ['creative breakthroughs', 'coding moments', 'late night inspiration'],
    summary: `Mock search results for "${query}"`,
    totalResults: mockMemories.length
  }
}