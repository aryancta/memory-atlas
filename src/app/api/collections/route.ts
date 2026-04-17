import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q')
    const tag = searchParams.get('tag')

    const where: any = {}
    
    if (q) {
      where.OR = [
        { name: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } }
      ]
    }
    
    if (tag) {
      where.theme = tag
    }

    const collections = await db.collection.findMany({
      where,
      orderBy: { updatedAt: 'desc' }
    })

    return NextResponse.json({
      items: collections
    })

  } catch (error) {
    console.error('Collections API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch collections' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, theme, color } = body

    if (!name) {
      return NextResponse.json(
        { error: 'Collection name is required' },
        { status: 400 }
      )
    }

    const collection = await db.collection.create({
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
    console.error('Create collection API error:', error)
    return NextResponse.json(
      { error: 'Failed to create collection' },
      { status: 500 }
    )
  }
}