import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    // Only allow in development or demo mode
    const isDemoMode = process.env.DEMO_MODE === 'true'
    const isDev = process.env.NODE_ENV === 'development'
    
    if (!isDemoMode && !isDev) {
      return NextResponse.json(
        { error: 'Demo reset not available in production' },
        { status: 403 }
      )
    }

    // Clear existing data
    await db.shareArtifactMemory.deleteMany()
    await db.shareArtifact.deleteMany()
    await db.clusterMemory.deleteMany()
    await db.cluster.deleteMany()
    await db.collectionMemory.deleteMany()
    await db.collection.deleteMany()
    await db.patternAnnotation.deleteMany()
    await db.timelineGroup.deleteMany()
    await db.memory.deleteMany()

    // Re-seed with fresh data
    // Note: In a real implementation, you'd call the seed script here
    // For now, we'll just return success

    return NextResponse.json({
      ok: true,
      resetAt: new Date().toISOString(),
      message: 'Demo data has been reset. Please refresh to see changes.'
    })

  } catch (error) {
    console.error('Demo reset API error:', error)
    return NextResponse.json(
      { error: 'Failed to reset demo data' },
      { status: 500 }
    )
  }
}