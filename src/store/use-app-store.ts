import { create } from 'zustand'
import { AppStore, SearchFilters, SearchResult, Collection } from '@/lib/types'

export const useAppStore = create<AppStore>((set, get) => ({
  // UI State
  currentView: 'constellation',
  selectedMemoryId: undefined,
  selectedCollectionId: undefined,
  isMemoryDrawerOpen: false,
  
  // Search State
  searchQuery: '',
  searchFilters: {},
  searchResults: undefined,
  isSearching: false,
  
  // Collections State
  collections: [],
  isCollectionDialogOpen: false,
  
  // Actions
  setCurrentView: (view) => set({ currentView: view }),
  
  setSelectedMemoryId: (id) => set({ 
    selectedMemoryId: id,
    isMemoryDrawerOpen: !!id
  }),
  
  setSelectedCollectionId: (id) => set({ selectedCollectionId: id }),
  
  setMemoryDrawerOpen: (open) => set({ 
    isMemoryDrawerOpen: open,
    selectedMemoryId: open ? get().selectedMemoryId : undefined
  }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSearchFilters: (filters) => set({ searchFilters: filters }),
  
  setSearchResults: (results) => set({ searchResults: results }),
  
  setIsSearching: (searching) => set({ isSearching: searching }),
  
  setCollections: (collections) => set({ collections }),
  
  setCollectionDialogOpen: (open) => set({ isCollectionDialogOpen: open })
}))