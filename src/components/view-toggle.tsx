"use client"

import { Network, Clock } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useAppStore } from "@/store/use-app-store"
import { ViewMode } from "@/lib/types"

export function ViewToggle() {
  const { currentView, setCurrentView } = useAppStore()

  return (
    <ToggleGroup
      type="single"
      value={currentView}
      onValueChange={(value) => {
        if (value) setCurrentView(value as ViewMode)
      }}
      className="border border-white/20 rounded-lg p-1 bg-white/5"
    >
      <ToggleGroupItem
        value="constellation"
        className="data-[state=on]:bg-aurora-cyan/20 data-[state=on]:text-aurora-cyan text-white/70 hover:text-white border-0"
      >
        <Network className="w-4 h-4 mr-2" />
        Constellation
      </ToggleGroupItem>
      <ToggleGroupItem
        value="timeline"
        className="data-[state=on]:bg-aurora-violet/20 data-[state=on]:text-aurora-violet text-white/70 hover:text-white border-0"
      >
        <Clock className="w-4 h-4 mr-2" />
        Timeline
      </ToggleGroupItem>
    </ToggleGroup>
  )
}