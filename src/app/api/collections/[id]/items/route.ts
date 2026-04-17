import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const collectionId = params.id
    const body = await request.json()
    const { memoryId } = body

    if (!memoryId) {
      return NextResponse.json(
        { error: 'Memory ID is required' },
        { status: 400 }
      )
    }

    // Check if memory exists
    const memory = await db.memory.findUnique({
      where: { id: memoryId }
    })

    if (!memory) {
      return NextResponse.json(
        { error: 'Memory not found' },
        { status: 404 }
      )
    }

    // Check if collection exists
    const collection = await db.collection.findUnique({
      where: { id: collectionId }
    })

    if (!collection) {
      return NextResponse.json(
        { error: 'Collection not found' },
        { status: 404 }
      )
    }

    // Check if already exists
    const existing = await db.collectionMemory.findUnique({
      where: {
        collectionId_memoryId: {
          collectionId,
          memoryId
        }
      }
    })

    if (existing) {
      return NextResponse.json(
        { error: 'Memory already in collection' },
        { status: 409 }
      )
    }

    // Add memory to collection
    await db.collectionMemory.create({
      data: {
        collectionId,
        memoryId
      }
    })

    // Update collection memory count
    const newCount = await db.collectionMemory.count({
      where: { collectionId }
    })

    const updatedCollection = await db.collection.update({
      where: { id: collectionId },
      data: { 
        memoryCount: newCount,
        updatedAt: new Date()
      }
    })

    return NextResponse.json({
      ok: true,
      collection: updatedCollection
    })

  } catch (error) {
    console.error('Add memory to collection API error:', error)
    return NextResponse.json(
      { error: 'Failed to add memory to collection' },
      { status: 500 }
    )
  }
}