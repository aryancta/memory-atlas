import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { parseJsonSafe } from '@/lib/utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const memoryId = params.id

    // Get the specific memory
    const memory = await db.memory.findUnique({
      where: { id: memoryId }
    })

    if (!memory) {
      return NextResponse.json(
        { error: 'Memory not found' },
        { status: 404 }
      )
    }

    // Convert to typed object
    const item = {
      ...memory,
      people: parseJsonSafe(memory.people, []),
      tags: parseJsonSafe(memory.tags, []),
      capturedAt: memory.capturedAt || undefined
    }

    // Find related memories based on shared people, emotions, tags
    const relatedWhere: any = {
      id: { not: memoryId },
      OR: []
    }

    // Same emotion
    if (memory.emotion) {
      relatedWhere.OR.push({ emotion: memory.emotion })
    }

    // Same source type
    relatedWhere.OR.push({ sourceType: memory.sourceType })

    // Time proximity (within 30 days)
    const timeWindow = 30 * 24 * 60 * 60 * 1000 // 30 days in ms
    const startTime = new Date(memory.createdAt.getTime() - timeWindow)
    const endTime = new Date(memory.createdAt.getTime() + timeWindow)
    
    relatedWhere.OR.push({
      createdAt: {
        gte: startTime,
        lte: endTime
      }
    })

    const relatedMemories = await db.memory.findMany({
      where: relatedWhere,
      orderBy: { importance: 'desc' },
      take: 6
    })

    // Convert related memories and filter by people (since people is JSON)
    let related = relatedMemories.map(mem => ({
      ...mem,
      people: parseJsonSafe(mem.people, []),
      tags: parseJsonSafe(mem.tags, []),
      capturedAt: mem.capturedAt || undefined
    }))

    // Filter by shared people or tags
    const memoryPeople = parseJsonSafe(memory.people, [])
    const memoryTags = parseJsonSafe(memory.tags, [])
    
    related = related.filter(rel => {
      const sharedPeople = rel.people.some((p: string) => memoryPeople.includes(p))
      const sharedTags = rel.tags.some((t: string) => memoryTags.includes(t))
      return sharedPeople || sharedTags || rel.emotion === memory.emotion
    })

    // Generate explanation for why this memory surfaced
    const whyMatched = generateWhyMatched(item, related)

    return NextResponse.json({
      item,
      related: related.slice(0, 4),
      whyMatched
    })

  } catch (error) {
    console.error('Memory detail API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch memory details' },
      { status: 500 }
    )
  }
}

function generateWhyMatched(memory: any, related: any[]): string {
  const reasons: string[] = []
  
  if (memory.importance >= 90) {
    reasons.push("High importance memory")
  }
  
  if (memory.isPinned) {
    reasons.push("Pinned by you")
  }
  
  if (memory.people.length > 0) {
    const people = memory.people.slice(0, 2).join(" and ")
    reasons.push(`Connected to ${people}`)
  }
  
  if (memory.emotion) {
    reasons.push(`${memory.emotion} emotional tone`)
  }
  
  if (related.length > 0) {
    reasons.push(`Part of ${related.length} related memories`)
  }
  
  if (reasons.length === 0) {
    return "This memory matches your search criteria"
  }
  
  return reasons.slice(0, 3).join(" • ")
}