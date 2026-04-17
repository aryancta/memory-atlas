import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; memoryId: string } }
) {
  try {
    const { id: collectionId, memoryId } = params

    // Remove memory from collection
    await db.collectionMemory.deleteMany({
      where: {
        collectionId,
        memoryId
      }
    })

    // Update collection memory count
    const newCount = await db.collectionMemory.count({
      where: { collectionId }
    })

    await db.collection.update({
      where: { id: collectionId },
      data: { 
        memoryCount: newCount,
        updatedAt: new Date()
      }
    })

    return NextResponse.json({
      ok: true
    })

  } catch (error) {
    console.error('Remove memory from collection API error:', error)
    return NextResponse.json(
      { error: 'Failed to remove memory from collection' },
      { status: 500 }
    )
  }
}