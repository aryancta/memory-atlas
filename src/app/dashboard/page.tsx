"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SiteHeader } from "@/components/site-header"
import { SearchBar } from "@/components/search-bar"
import { ViewToggle } from "@/components/view-toggle"
import { ConstellationCanvas } from "@/components/constellation-canvas"
import { useAppStore } from "@/store/use-app-store"
import { 
  Plus, 
  Folder, 
  Clock, 
  Star, 
  Sparkles,
  Search,
  Settings,
  History
} from "lucide-react"
import { Collection, MemoryNode } from "@/lib/types"
import { formatMemoryCount, formatTimeAgo } from "@/lib/utils"

export default function DashboardPage() {
  const { 
    currentView, 
    searchResults, 
    isSearching,
    collections,
    setCollections,
    setCollectionDialogOpen,
    searchFilters,
    setSearchResults,
    setIsSearching,
    selectedMemoryId,
    setSelectedMemoryId
  } = useAppStore()
  
  const [recentSearches] = useState([
    "memories with Maya",
    "creative breakthroughs", 
    "family stories"
  ])

  // Load collections on mount
  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await fetch('/api/collections')
        const data = await response.json()
        setCollections(data.items)
      } catch (error) {
        console.error('Failed to load collections:', error)
        // Set mock collections as fallback
        setCollections([
          {
            id: 'col_001',
            name: 'Creative Sparks',
            description: 'Moments of inspiration and breakthrough ideas',
            theme: 'inspiration',
            color: '#06E7F7',
            createdAt: new Date('2024-01-15'),
            updatedAt: new Date('2024-03-15'),
            memoryCount: 5
          },
          {
            id: 'col_002', 
            name: 'Maya Memories',
            description: 'Special moments with Maya',
            theme: 'friendship',
            color: '#EC4899',
            createdAt: new Date('2024-02-01'),
            updatedAt: new Date('2024-03-10'),
            memoryCount: 8
          },
          {
            id: 'col_003',
            name: 'Family Stories', 
            description: 'Precious memories with family',
            theme: 'family',
            color: '#F59E0B',
            createdAt: new Date('2023-12-01'),
            updatedAt: new Date('2024-01-20'),
            memoryCount: 12
          }
        ])
      }
    }

    fetchCollections()
  }, [setCollections])

  const handleSearch = async (query: string) => {
    if (!query.trim()) return
    
    setIsSearching(true)
    
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          query, 
          filters: searchFilters 
        })
      })
      
      if (response.ok) {
        const results = await response.json()
        setSearchResults(results)
      } else {
        console.error('Search failed:', response.statusText)
        // Set mock results as fallback
        setSearchResults({
          query,
          clusters: [],
          nodes: [],
          suggestions: ['Try a different search', 'Browse collections instead'],
          summary: `No results found for "${query}"`,
          totalResults: 0
        })
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className="min-h-screen bg-cosmic-gradient">
      <SiteHeader showCTA={false} />
      
      <div className="container py-8">
        <div className="grid lg:grid-cols-[300px,1fr] gap-8">
          {/* Left Sidebar */}
          <div className="space-y-6">
            {/* Collections */}
            <Card className="glass">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Folder className="w-5 h-5" />
                    Collections
                  </h2>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setCollectionDialogOpen(true)}
                    className="text-white/70 hover:text-white hover:bg-white/10"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {collections.map((collection) => (
                      <motion.div
                        key={collection.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link href={`/collections/${collection.id}`}>
                          <Card className="cursor-pointer transition-colors hover:bg-white/5 border-white/10">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <div 
                                  className="w-3 h-3 rounded-full mt-1.5"
                                  style={{ backgroundColor: collection.color }}
                                />
                                <div className="flex-1 min-w-0">
                                  <h3 className="font-medium text-white truncate">
                                    {collection.name}
                                  </h3>
                                  <p className="text-sm text-white/60 truncate">
                                    {formatMemoryCount(collection.memoryCount)}
                                  </p>
                                  <p className="text-xs text-white/40 mt-1">
                                    {formatTimeAgo(collection.updatedAt)}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      </motion.div>
                    ))}
                    
                    {collections.length === 0 && (
                      <div className="text-center py-8 text-white/60">
                        <Folder className="w-8 h-8 mx-auto mb-2 opacity-40" />
                        <p className="text-sm">No collections yet</p>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setCollectionDialogOpen(true)}
                          className="mt-2 text-aurora-cyan hover:text-aurora-cyan hover:bg-aurora-cyan/10"
                        >
                          Create your first collection
                        </Button>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Recent Searches */}
            <Card className="glass">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <History className="w-5 h-5" />
                  Recent Searches
                </h3>
                
                <div className="space-y-2">
                  {recentSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleSearch(search)}
                      className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors w-full text-left p-2 rounded hover:bg-white/5"
                    >
                      <Search className="w-3 h-3" />
                      {search}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="glass">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                
                <div className="space-y-2">
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
                  >
                    <Link href="/timeline">
                      <Clock className="w-4 h-4 mr-2" />
                      Timeline View
                    </Link>
                  </Button>
                  
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
                  >
                    <Link href="/collections">
                      <Folder className="w-4 h-4 mr-2" />
                      All Collections
                    </Link>
                  </Button>
                  
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
                  >
                    <Link href="/settings">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Your Memory Atlas</h1>
                <p className="text-white/70 mt-1">
                  Discover connections and rediscover forgotten moments
                </p>
              </div>
              
              <ViewToggle />
            </div>

            {/* Search Bar */}
            <SearchBar onSearch={handleSearch} />

            {/* Main Visualization Area */}
            <Card className="glass min-h-[600px]">
              <CardContent className="p-8">
                {/* Empty State - No Search */}
                {!searchResults && !isSearching && (
                  <div className="flex flex-col items-center justify-center h-[500px] text-center space-y-6">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-aurora-violet/20 to-aurora-magenta/20 flex items-center justify-center">
                        <Sparkles className="w-12 h-12 text-aurora-violet" />
                      </div>
                      <div className="absolute inset-0 bg-memory-gradient rounded-full blur-xl scale-150 opacity-30" />
                    </div>
                    
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold text-white">
                        Start Exploring Your Memories
                      </h3>
                      <p className="text-white/70 max-w-md">
                        Search by emotion, people, or context to discover forgotten connections 
                        in your personal constellation of memories.
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <p className="text-sm text-white/60">Try searching for:</p>
                      <div className="flex flex-wrap gap-2 justify-center max-w-md">
                        {["moments with friends", "creative breakthroughs", "family stories", "recent conversations"].map(suggestion => (
                          <Badge
                            key={suggestion}
                            variant="outline"
                            className="cursor-pointer border-white/20 text-white/70 hover:border-aurora-cyan/50 hover:text-aurora-cyan transition-colors"
                            onClick={() => handleSearch(suggestion)}
                          >
                            {suggestion}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Loading State */}
                {isSearching && (
                  <div className="flex flex-col items-center justify-center h-[500px] text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-aurora-violet/20 to-aurora-magenta/20 flex items-center justify-center animate-pulse">
                      <Search className="w-6 h-6 text-aurora-violet animate-spin" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Searching Your Universe</h3>
                      <p className="text-white/70">Finding connections and clusters...</p>
                    </div>
                  </div>
                )}

                {/* Search Results - Placeholder */}
                {searchResults && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {searchResults.summary}
                        </h3>
                        <p className="text-sm text-white/60">
                          Found {searchResults.totalResults} memories in {searchResults.clusters.length} clusters
                        </p>
                      </div>
                    </div>
                    
                    {/* Constellation/Timeline Views */}
                    <div className="h-[500px]">
                      {currentView === 'constellation' ? (
                        <ConstellationCanvas
                          nodes={searchResults.nodes}
                          edges={[]} // Will be populated with actual edges
                          selectedNodeId={selectedMemoryId}
                          onNodeSelect={setSelectedMemoryId}
                          onNodeHover={(nodeId) => console.log('Hovering:', nodeId)}
                          className="w-full h-full bg-cosmic-deep/20 border border-white/10 rounded-lg"
                        />
                      ) : (
                        <div className="h-full rounded-lg border border-white/10 bg-white/5 flex items-center justify-center">
                          <p className="text-white/60">Timeline visualization coming soon</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}