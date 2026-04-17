export interface Memory {
  id: string
  title: string
  content?: string
  sourceType: string
  sourceLabel: string
  createdAt: Date
  capturedAt?: Date
  people: string[]
  emotion?: string
  location?: string
  tags: string[]
  importance: number
  embeddingHint?: string
  thumbnailUrl?: string
  color: string
  isPinned: boolean
}

export interface Collection {
  id: string
  name: string
  description?: string
  theme?: string
  color: string
  coverMemoryId?: string
  createdAt: Date
  updatedAt: Date
  memoryCount: number
  shareSlug?: string
  memories?: Memory[]
}

export interface Cluster {
  id: string
  query?: string
  title: string
  summary?: string
  emotion?: string
  people: string[]
  score: number
  centerX: number
  centerY: number
  memories?: Memory[]
}

export interface MemoryNode {
  id: string
  x: number
  y: number
  radius: number
  memory: Memory
  clusterId?: string
  connections: string[]
}

export interface Edge {
  from: string
  to: string
  strength: number
  type: 'emotion' | 'person' | 'time' | 'theme'
}

export interface TimelineGroup {
  id: string
  label: string
  startDate: Date
  endDate: Date
  memoryIds: string[]
  summary?: string
  patternTags: string[]
  memories?: Memory[]
}

export interface PatternAnnotation {
  id: string
  type: string
  label: string
  description?: string
  relatedMemoryIds: string[]
}

export interface ShareArtifact {
  id: string
  collectionId?: string
  title: string
  summary?: string
  style: string
  previewImageUrl?: string
  downloadUrl?: string
  createdAt: Date
  memories: Memory[]
}

export interface SearchFilters {
  emotion?: string[]
  people?: string[]
  timeRange?: [Date, Date]
  types?: string[]
  location?: string
}

export interface SearchResult {
  query: string
  clusters: Cluster[]
  nodes: MemoryNode[]
  suggestions: string[]
  summary: string
  totalResults: number
}

export interface ConstellationViewProps {
  nodes: MemoryNode[]
  edges: Edge[]
  selectedNodeId?: string
  onNodeSelect: (nodeId: string) => void
  onNodeHover: (nodeId: string | null) => void
  className?: string
}

export interface MemoryCardProps {
  memory: Memory
  variant?: 'default' | 'compact' | 'featured'
  showActions?: boolean
  onSave?: (memoryId: string) => void
  onPin?: (memoryId: string) => void
  className?: string
}

export interface CollectionCardProps {
  collection: Collection
  variant?: 'grid' | 'list'
  showStats?: boolean
  className?: string
}

// API Response Types
export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

export interface MemoryListResponse {
  items: Memory[]
  total: number
  filtersApplied: SearchFilters
}

export interface CollectionListResponse {
  items: Collection[]
}

export interface SearchResponse {
  query: string
  clusters: Cluster[]
  nodes: MemoryNode[]
  suggestions: string[]
  summary: string
}

export interface TimelineResponse {
  groups: TimelineGroup[]
  patterns: PatternAnnotation[]
}

// Store Types
export interface AppStore {
  // UI State
  currentView: 'constellation' | 'timeline'
  selectedMemoryId?: string
  selectedCollectionId?: string
  isMemoryDrawerOpen: boolean
  
  // Search State
  searchQuery: string
  searchFilters: SearchFilters
  searchResults?: SearchResult
  isSearching: boolean
  
  // Collections State
  collections: Collection[]
  isCollectionDialogOpen: boolean
  
  // Actions
  setCurrentView: (view: 'constellation' | 'timeline') => void
  setSelectedMemoryId: (id: string | undefined) => void
  setSelectedCollectionId: (id: string | undefined) => void
  setMemoryDrawerOpen: (open: boolean) => void
  setSearchQuery: (query: string) => void
  setSearchFilters: (filters: SearchFilters) => void
  setSearchResults: (results: SearchResult | undefined) => void
  setIsSearching: (searching: boolean) => void
  setCollections: (collections: Collection[]) => void
  setCollectionDialogOpen: (open: boolean) => void
}

// Configuration Types
export interface ThemeConfig {
  name: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
  }
}

export interface SourceType {
  id: string
  label: string
  description: string
  icon: string
  color: string
  enabled: boolean
}

// Emotion and Theme Types
export type EmotionType = 
  | 'inspired' 
  | 'nostalgic' 
  | 'anxious' 
  | 'excited' 
  | 'calm' 
  | 'happy' 
  | 'reflective'
  | 'creative'
  | 'peaceful'
  | 'warm'
  | 'collaborative'

export type SourceTypeId = 
  | 'notes' 
  | 'photos' 
  | 'messages' 
  | 'bookmarks' 
  | 'calendar'
  | 'social'

export type ViewMode = 'constellation' | 'timeline'

export type CollectionTheme = 
  | 'inspiration'
  | 'friendship' 
  | 'family'
  | 'growth'
  | 'creativity'
  | 'adventure'
  | 'learning'