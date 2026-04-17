"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ConstellationViewProps, MemoryNode, Edge } from "@/lib/types"
import { cn } from "@/lib/utils"
import { getEmotionColor, getSourceTypeColor } from "@/lib/utils"

interface ConstellationCanvasProps {
  nodes: MemoryNode[]
  edges: Edge[]
  selectedNodeId?: string
  onNodeSelect: (nodeId: string) => void
  onNodeHover: (nodeId: string | null) => void
  className?: string
}

export function ConstellationCanvas({
  nodes,
  edges,
  selectedNodeId,
  onNodeSelect,
  onNodeHover,
  className
}: ConstellationCanvasProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)

  useEffect(() => {
    const updateDimensions = () => {
      if (svgRef.current) {
        const rect = svgRef.current.getBoundingClientRect()
        setDimensions({ width: rect.width, height: rect.height })
      }
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  const getNodePosition = (node: MemoryNode) => ({
    x: node.x * dimensions.width,
    y: node.y * dimensions.height
  })

  const handleNodeClick = (nodeId: string) => {
    onNodeSelect(nodeId)
  }

  const handleNodeHover = (nodeId: string | null) => {
    setHoveredNodeId(nodeId)
    onNodeHover(nodeId)
  }

  const getNodeColor = (node: MemoryNode) => {
    if (node.memory.emotion) {
      return getEmotionColor(node.memory.emotion)
    }
    return getSourceTypeColor(node.memory.sourceType)
  }

  const isNodeConnected = (nodeId: string) => {
    if (!hoveredNodeId) return false
    if (nodeId === hoveredNodeId) return true
    
    const hoveredNode = nodes.find(n => n.id === hoveredNodeId)
    return hoveredNode?.connections.includes(nodeId) || false
  }

  const getConnectionOpacity = (edge: Edge) => {
    if (!hoveredNodeId) return 0.2
    if (edge.from === hoveredNodeId || edge.to === hoveredNodeId) return 0.8
    return 0.1
  }

  return (
    <div className={cn("relative w-full h-full overflow-hidden rounded-lg", className)}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-memory-gradient" />
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern
              id="constellation-grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="25" cy="25" r="0.5" fill="rgba(6, 231, 247, 0.1)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#constellation-grid)" />
        </svg>
      </div>

      {/* Main SVG Canvas */}
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        className="relative z-10"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
      >
        <defs>
          {/* Gradients for nodes */}
          <radialGradient id="nodeGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          
          {/* Glow filters */}
          <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        <g className="connections">
          {edges.map((edge, index) => {
            const fromNode = nodes.find(n => n.id === edge.from)
            const toNode = nodes.find(n => n.id === edge.to)
            
            if (!fromNode || !toNode) return null
            
            const fromPos = getNodePosition(fromNode)
            const toPos = getNodePosition(toNode)
            
            return (
              <motion.line
                key={`${edge.from}-${edge.to}`}
                x1={fromPos.x}
                y1={fromPos.y}
                x2={toPos.x}
                y2={toPos.y}
                stroke="rgba(6, 231, 247, 0.4)"
                strokeWidth={edge.strength * 2}
                opacity={getConnectionOpacity(edge)}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: getConnectionOpacity(edge)
                }}
                transition={{ 
                  duration: 1, 
                  delay: index * 0.1,
                  opacity: { duration: 0.3 }
                }}
                className="pointer-events-none"
              />
            )
          })}
        </g>

        {/* Memory nodes */}
        <g className="nodes">
          {nodes.map((node, index) => {
            const pos = getNodePosition(node)
            const isSelected = selectedNodeId === node.id
            const isHovered = hoveredNodeId === node.id
            const isConnected = isNodeConnected(node.id)
            const nodeColor = getNodeColor(node)
            
            return (
              <g key={node.id}>
                {/* Node glow effect when hovered/selected */}
                {(isHovered || isSelected) && (
                  <motion.circle
                    cx={pos.x}
                    cy={pos.y}
                    r={node.radius + 10}
                    fill={nodeColor}
                    opacity={0.2}
                    initial={{ r: node.radius, opacity: 0 }}
                    animate={{ r: node.radius + 10, opacity: 0.2 }}
                    transition={{ duration: 0.3 }}
                    className="pointer-events-none"
                  />
                )}
                
                {/* Main node */}
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r={node.radius}
                  fill={nodeColor}
                  stroke={isSelected ? "#06E7F7" : "rgba(255,255,255,0.2)"}
                  strokeWidth={isSelected ? 2 : 1}
                  opacity={hoveredNodeId && !isConnected && !isHovered ? 0.3 : 1}
                  filter={isHovered || isSelected ? "url(#nodeGlow)" : undefined}
                  initial={{ 
                    scale: 0, 
                    opacity: 0,
                    x: pos.x,
                    y: pos.y 
                  }}
                  animate={{ 
                    scale: 1, 
                    opacity: hoveredNodeId && !isConnected && !isHovered ? 0.3 : 1,
                    x: pos.x,
                    y: pos.y
                  }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.05,
                    type: "spring",
                    damping: 15
                  }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="cursor-pointer"
                  onClick={() => handleNodeClick(node.id)}
                  onMouseEnter={() => handleNodeHover(node.id)}
                  onMouseLeave={() => handleNodeHover(null)}
                />
                
                {/* Node inner gradient */}
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r={node.radius * 0.6}
                  fill="url(#nodeGradient)"
                  className="pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ duration: 0.5, delay: index * 0.05 + 0.2 }}
                />

                {/* Node label on hover */}
                {isHovered && (
                  <motion.g
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <rect
                      x={pos.x - 60}
                      y={pos.y - node.radius - 30}
                      width="120"
                      height="20"
                      rx="10"
                      fill="rgba(10, 11, 30, 0.9)"
                      stroke="rgba(255,255,255,0.2)"
                      strokeWidth="0.5"
                    />
                    <text
                      x={pos.x}
                      y={pos.y - node.radius - 16}
                      textAnchor="middle"
                      fontSize="10"
                      fill="white"
                      className="pointer-events-none select-none"
                    >
                      {node.memory.title.length > 16 
                        ? node.memory.title.substring(0, 16) + "..."
                        : node.memory.title
                      }
                    </text>
                  </motion.g>
                )}
              </g>
            )
          })}
        </g>

        {/* Floating particles effect */}
        <g className="particles opacity-30">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.circle
              key={i}
              r="1"
              fill="rgba(6, 231, 247, 0.6)"
              initial={{
                cx: Math.random() * dimensions.width,
                cy: Math.random() * dimensions.height,
                opacity: 0
              }}
              animate={{
                cx: Math.random() * dimensions.width,
                cy: Math.random() * dimensions.height,
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear"
              }}
            />
          ))}
        </g>
      </svg>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 space-y-2">
        <div className="bg-cosmic-deep/80 backdrop-blur-sm border border-white/20 rounded-lg p-3">
          <h4 className="text-xs font-medium text-white mb-2">Legend</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-aurora-cyan" />
              <span className="text-white/70">Inspired memories</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-aurora-magenta" />
              <span className="text-white/70">Creative moments</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <span className="text-white/70">Family & warmth</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute top-4 right-4">
        <div className="bg-cosmic-deep/80 backdrop-blur-sm border border-white/20 rounded-lg p-2">
          <p className="text-xs text-white/70">
            Click nodes to explore • Hover to see connections
          </p>
        </div>
      </div>
    </div>
  )
}