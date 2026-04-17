import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { parseJsonSafe } from '@/lib/utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const collectionId = params.id

    // Get collection with its memories
    const collection = await db.collection.findUnique({
      where: { id: collectionId },
      include: {
        memories: {
          include: {
            memory: true
          },
          orderBy: {
            addedAt: 'desc'
          }
        }
      }
    })

    if (!collection) {
      return NextResponse.json(
        { error: 'Collection not found' },
        { status: 404 }
      )
    }

    // Convert memories to typed objects
    const memories = collection.memories.map(cm => ({
      ...cm.memory,
      people: parseJsonSafe(cm.memory.people, []),
      tags: parseJsonSafe(cm.memory.tags, []),
      capturedAt: cm.memory.capturedAt || undefined
    }))

    // Generate AI summary based on memories
    const summary = generateCollectionSummary(collection, memories)

    return NextResponse.json({
      item: {
        ...collection,
        memories: undefined // Remove the raw relation data
      },
      memories,
      summary
    })

  } catch (error) {
    console.error('Collection detail API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch collection' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const collectionId = params.id
    const body = await request.json()
    const { name, description, theme, color } = body

    const collection = await db.collection.update({
      where: { id: collectionId },
      data: {
        name,
        description: description || null,
        theme: theme || null,
        color: color || '#8B5CF6'
      }
    })

    return NextResponse.json({
      item: collection
    })

  } catch (error) {
    console.error('Update collection API error:', error)
    return NextResponse.json(
      { error: 'Failed to update collection' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const collectionId = params.id

    await db.collection.delete({
      where: { id: collectionId }
    })

    return NextResponse.json({
      ok: true
    })

  } catch (error) {
    console.error('Delete collection API error:', error)
    return NextResponse.json(
      { error: 'Failed to delete collection' },
      { status: 500 }
    )
  }
}

function generateCollectionSummary(collection: any, memories: any[]): string {
  if (memories.length === 0) {
    return `${collection.name} is ready for your memories.`
  }

  const memoryCount = memories.length
  const memoryText = memoryCount === 1 ? 'memory' : 'memories'
  
  // Extract patterns
  const emotions = memories.map(m => m.emotion).filter(Boolean)
  const topEmotion = emotions.length > 0 ? emotions.sort((a,b) => 
    emotions.filter(e => e === b).length - emotions.filter(e => e === a).length
  )[0] : null
  
  const allPeople = memories.flatMap(m => m.people)
  const uniquePeople = Array.from(new Set(allPeople))
  
  let summary = `This collection contains ${memoryCount} ${memoryText}`
  
  if (topEmotion) {
    summary += ` with a ${topEmotion} theme`
  }
  
  if (uniquePeople.length > 0) {
    const peopleText = uniquePeople.length === 1 ? uniquePeople[0] : 
                     uniquePeople.length === 2 ? `${uniquePeople[0]} and ${uniquePeople[1]}` :
                     `${uniquePeople[0]}, ${uniquePeople[1]} and ${uniquePeople.length - 2} others`
    summary += ` featuring ${peopleText}`
  }
  
  // Get date range
  const dates = memories.map(m => new Date(m.createdAt)).sort((a,b) => a.getTime() - b.getTime())
  if (dates.length > 1) {
    const start = dates[0]
    const end = dates[dates.length - 1]
    const monthsDiff = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth()
    
    if (monthsDiff > 12) {
      summary += ` spanning ${Math.round(monthsDiff / 12)} years`
    } else if (monthsDiff > 1) {
      summary += ` over ${monthsDiff} months`
    }
  }
  
  return summary + '.'
}