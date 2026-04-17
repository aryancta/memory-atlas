import { Memory, Collection, Cluster, MemoryNode, Edge } from './types'

export const mockMemories: Memory[] = [
  {
    id: 'mem_001',
    title: 'Late night coding breakthrough',
    content: 'Finally figured out that recursive algorithm that\'s been bugging me for weeks. The solution came to me at 2am while making coffee.',
    sourceType: 'notes',
    sourceLabel: 'Personal Notes',
    createdAt: new Date('2024-03-15T02:30:00Z'),
    capturedAt: new Date('2024-03-15T02:30:00Z'),
    people: ['Alex', 'Maya'],
    emotion: 'inspired',
    location: 'Home office',
    tags: ['coding', 'breakthrough', 'algorithms', 'coffee'],
    importance: 85,
    embeddingHint: 'coding breakthrough recursive algorithm late night inspiration',
    color: '#06E7F7',
    isPinned: false
  },
  {
    id: 'mem_002', 
    title: 'Maya\'s exhibition opening',
    content: 'Maya\'s first solo art exhibition was incredible. Her piece about digital identity really resonated with me.',
    sourceType: 'photos',
    sourceLabel: 'Camera Roll',
    createdAt: new Date('2024-02-28T19:00:00Z'),
    capturedAt: new Date('2024-02-28T19:00:00Z'),
    people: ['Maya', 'Sarah', 'David'],
    emotion: 'inspired',
    location: 'Downtown Gallery',
    tags: ['art', 'exhibition', 'friends', 'identity'],
    importance: 90,
    embeddingHint: 'art exhibition digital identity light shadow Maya creative inspiration',
    color: '#EC4899',
    isPinned: true
  },
  {
    id: 'mem_003',
    title: 'Dad\'s old recipe collection',
    content: 'Found dad\'s handwritten recipe cards in the attic. His chicken tikka masala recipe has coffee stains and margin notes.',
    sourceType: 'photos',
    sourceLabel: 'Family Photos', 
    createdAt: new Date('2023-12-10T16:45:00Z'),
    capturedAt: new Date('2023-12-10T16:45:00Z'),
    people: ['Dad', 'Maya', 'Mom'],
    emotion: 'nostalgic',
    location: 'Family home',
    tags: ['family', 'recipes', 'memories', 'food'],
    importance: 95,
    embeddingHint: 'father recipes handwritten family memories cooking heritage',
    color: '#F59E0B',
    isPinned: false
  }
]

export const mockCollections: Collection[] = [
  {
    id: 'col_001',
    name: 'Creative Sparks',
    description: 'Moments of inspiration and breakthrough ideas that shaped my projects',
    theme: 'inspiration',
    color: '#06E7F7',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-03-15'),
    memoryCount: 5,
    coverMemoryId: 'mem_001'
  },
  {
    id: 'col_002',
    name: 'Maya Memories',
    description: 'Special moments with Maya - from art exhibitions to late night conversations',
    theme: 'friendship', 
    color: '#EC4899',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-03-10'),
    memoryCount: 8,
    coverMemoryId: 'mem_002'
  },
  {
    id: 'col_003',
    name: 'Family Stories',
    description: 'Precious memories with family that I want to preserve and remember',
    theme: 'family',
    color: '#F59E0B', 
    createdAt: new Date('2023-12-01'),
    updatedAt: new Date('2024-01-20'),
    memoryCount: 12,
    coverMemoryId: 'mem_003'
  }
]

export const mockClusters: Cluster[] = [
  {
    id: 'cluster_001',
    title: 'Creative Breakthroughs',
    summary: 'Moments of inspiration and creative problem-solving',
    emotion: 'inspired',
    people: ['Maya', 'Alex'],
    score: 0.9,
    centerX: 0.3,
    centerY: 0.2,
    memories: [mockMemories[0], mockMemories[1]]
  },
  {
    id: 'cluster_002', 
    title: 'Family Connections',
    summary: 'Precious memories with family members',
    emotion: 'nostalgic',
    people: ['Dad', 'Mom'],
    score: 0.95,
    centerX: 0.7,
    centerY: 0.4,
    memories: [mockMemories[2]]
  }
]

export const mockNodes: MemoryNode[] = mockMemories.map((memory, index) => ({
  id: memory.id,
  x: 0.2 + (index * 0.3),
  y: 0.3 + (index * 0.2),
  radius: 8 + (memory.importance / 100) * 16,
  memory,
  clusterId: index < 2 ? 'cluster_001' : 'cluster_002',
  connections: index === 0 ? ['mem_002'] : index === 1 ? ['mem_001'] : []
}))

export const mockEdges: Edge[] = [
  {
    from: 'mem_001',
    to: 'mem_002',
    strength: 0.8,
    type: 'person'
  }
]

export const mockSearchSuggestions = [
  "moments with Maya",
  "creative breakthroughs", 
  "family stories",
  "late night inspirations",
  "art and exhibitions",
  "coding achievements",
  "nostalgic memories",
  "recent conversations"
]

export function getMockSearchResults(query: string) {
  const filteredMemories = mockMemories.filter(memory => 
    memory.title.toLowerCase().includes(query.toLowerCase()) ||
    memory.content?.toLowerCase().includes(query.toLowerCase()) ||
    memory.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
    memory.people.some(person => person.toLowerCase().includes(query.toLowerCase()))
  )

  const clusters = mockClusters.filter(cluster =>
    cluster.title.toLowerCase().includes(query.toLowerCase()) ||
    cluster.summary?.toLowerCase().includes(query.toLowerCase())
  )

  const nodes = filteredMemories.map((memory, index) => ({
    id: memory.id,
    x: 0.2 + (index * 0.2),
    y: 0.2 + (index * 0.3), 
    radius: 8 + (memory.importance / 100) * 16,
    memory,
    clusterId: clusters[0]?.id,
    connections: []
  }))

  return {
    query,
    clusters,
    nodes,
    suggestions: mockSearchSuggestions.filter(s => 
      s.toLowerCase().includes(query.toLowerCase())
    ),
    summary: `Found ${filteredMemories.length} memories related to "${query}"`,
    totalResults: filteredMemories.length
  }
}

export function getMockMemoryById(id: string): Memory | undefined {
  return mockMemories.find(memory => memory.id === id)
}

export function getMockCollectionById(id: string): Collection | undefined {
  return mockCollections.find(collection => collection.id === id)
}

// Mock API delay for realistic loading states
export function mockApiDelay(ms = 500): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}