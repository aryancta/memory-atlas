"use client"

import { useState } from "react"
import { Search, Filter, X, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useAppStore } from "@/store/use-app-store"
import { EMOTIONS, SOURCE_TYPES, SEARCH_SUGGESTIONS } from "@/lib/constants"
import { cn } from "@/lib/utils"

interface SearchBarProps {
  onSearch: (query: string) => void
  placeholder?: string
  className?: string
}

export function SearchBar({ 
  onSearch, 
  placeholder = "Search by feeling, person, place, or moment...",
  className 
}: SearchBarProps) {
  const { searchQuery, searchFilters, setSearchQuery, setSearchFilters } = useAppStore()
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [tempFilters, setTempFilters] = useState(searchFilters)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    onSearch(query)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(searchQuery)
    }
  }

  const applyFilters = () => {
    setSearchFilters(tempFilters)
    setIsFilterOpen(false)
    if (searchQuery) {
      onSearch(searchQuery)
    }
  }

  const clearFilters = () => {
    const empty = {}
    setTempFilters(empty)
    setSearchFilters(empty)
    setIsFilterOpen(false)
  }

  const toggleEmotion = (emotion: string) => {
    const current = tempFilters.emotion || []
    setTempFilters({
      ...tempFilters,
      emotion: current.includes(emotion)
        ? current.filter(e => e !== emotion)
        : [...current, emotion]
    })
  }

  const toggleSourceType = (type: string) => {
    const current = tempFilters.types || []
    setTempFilters({
      ...tempFilters,
      types: current.includes(type)
        ? current.filter(t => t !== type)
        : [...current, type]
    })
  }

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    handleSearch(suggestion)
  }

  const activeFiltersCount = Object.keys(searchFilters).reduce((count, key) => {
    const value = searchFilters[key as keyof typeof searchFilters]
    if (Array.isArray(value)) return count + value.length
    if (value) return count + 1
    return count
  }, 0)

  return (
    <div className={cn("space-y-4", className)}>
      {/* Main Search Bar */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
          <Search className="w-4 h-4" />
        </div>
        
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="pl-10 pr-20 h-12 bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-aurora-cyan focus:ring-aurora-cyan/20"
        />
        
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {/* Filter Button */}
          <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-8 px-2 text-white/70 hover:text-white hover:bg-white/10",
                  activeFiltersCount > 0 && "text-aurora-cyan"
                )}
              >
                <Filter className="w-4 h-4" />
                {activeFiltersCount > 0 && (
                  <span className="ml-1 text-xs">{activeFiltersCount}</span>
                )}
              </Button>
            </PopoverTrigger>
            
            <PopoverContent 
              className="w-80 p-0 bg-cosmic-midnight/95 backdrop-blur-md border-white/20" 
              align="end"
            >
              <Card className="border-0 shadow-none">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Filters</h3>
                    {activeFiltersCount > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearFilters}
                        className="text-white/70 hover:text-white"
                      >
                        Clear all
                      </Button>
                    )}
                  </div>

                  {/* Emotion Filter */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-white/90">Emotion</h4>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(EMOTIONS).slice(0, 8).map(([key, emotion]) => {
                        const isSelected = tempFilters.emotion?.includes(key)
                        return (
                          <Badge
                            key={key}
                            variant="outline"
                            className={cn(
                              "cursor-pointer transition-all hover:scale-105",
                              isSelected
                                ? "bg-aurora-cyan/20 border-aurora-cyan text-aurora-cyan"
                                : "border-white/20 text-white/70 hover:border-white/40"
                            )}
                            onClick={() => toggleEmotion(key)}
                          >
                            {emotion.label}
                          </Badge>
                        )
                      })}
                    </div>
                  </div>

                  <Separator className="bg-white/10" />

                  {/* Source Type Filter */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-white/90">Source</h4>
                    <div className="space-y-2">
                      {SOURCE_TYPES.slice(0, 5).map((source) => {
                        const isSelected = tempFilters.types?.includes(source.id)
                        return (
                          <div
                            key={source.id}
                            className={cn(
                              "flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors",
                              isSelected
                                ? "bg-aurora-cyan/10 border border-aurora-cyan/20"
                                : "hover:bg-white/5"
                            )}
                            onClick={() => toggleSourceType(source.id)}
                          >
                            <div className="flex-1 flex items-center gap-3">
                              <div 
                                className="w-6 h-6 rounded flex items-center justify-center text-xs"
                                style={{ backgroundColor: `${source.color}20`, color: source.color }}
                              >
                                {source.label[0]}
                              </div>
                              <span className={cn(
                                "text-sm",
                                isSelected ? "text-aurora-cyan" : "text-white/90"
                              )}>
                                {source.label}
                              </span>
                            </div>
                            {isSelected && (
                              <div className="w-4 h-4 rounded-full bg-aurora-cyan flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-cosmic-deep" />
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <Separator className="bg-white/10" />

                  {/* Apply Button */}
                  <Button
                    onClick={applyFilters}
                    className="w-full bg-aurora-gradient text-white hover:opacity-90"
                  >
                    Apply Filters
                  </Button>
                </CardContent>
              </Card>
            </PopoverContent>
          </Popover>

          {/* Search Button */}
          <Button
            onClick={() => handleSearch(searchQuery)}
            size="sm"
            className="bg-aurora-gradient text-white hover:opacity-90"
          >
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-white/60">Filters:</span>
          
          {searchFilters.emotion?.map(emotion => (
            <Badge
              key={emotion}
              variant="outline"
              className="border-aurora-cyan/50 text-aurora-cyan bg-aurora-cyan/10"
            >
              {EMOTIONS[emotion as keyof typeof EMOTIONS]?.label || emotion}
              <button
                onClick={() => {
                  const newFilters = {
                    ...searchFilters,
                    emotion: searchFilters.emotion?.filter(e => e !== emotion)
                  }
                  setSearchFilters(newFilters)
                }}
                className="ml-1 hover:opacity-70"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          
          {searchFilters.types?.map(type => {
            const source = SOURCE_TYPES.find(s => s.id === type)
            return (
              <Badge
                key={type}
                variant="outline"
                className="border-aurora-violet/50 text-aurora-violet bg-aurora-violet/10"
              >
                {source?.label || type}
                <button
                  onClick={() => {
                    const newFilters = {
                      ...searchFilters,
                      types: searchFilters.types?.filter(t => t !== type)
                    }
                    setSearchFilters(newFilters)
                  }}
                  className="ml-1 hover:opacity-70"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )
          })}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-white/60 hover:text-white"
          >
            Clear all
          </Button>
        </div>
      )}

      {/* Search Suggestions */}
      {!searchQuery && activeFiltersCount === 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-aurora-cyan" />
            <span className="text-xs text-white/60">Try searching for:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SEARCH_SUGGESTIONS.slice(0, 6).map(suggestion => (
              <Badge
                key={suggestion}
                variant="outline"
                className="cursor-pointer border-white/20 text-white/70 hover:border-aurora-cyan/50 hover:text-aurora-cyan transition-colors"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}