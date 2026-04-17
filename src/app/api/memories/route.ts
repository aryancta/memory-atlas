import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { parseJsonSafe } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    // Parse query parameters
    const q = searchParams.get('q')
    const source = searchParams.get('source')
    const person = searchParams.get('person')
    const emotion = searchParams.get('emotion')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const type = searchParams.get('type')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    // Build where clause
    const where: any = {}
    
    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { content: { contains: q, mode: 'insensitive' } },
        { embeddingHint: { contains: q, mode: 'insensitive' } }
      ]
    }
    
    if (source) {
      where.sourceType = source
    }
    
    if (emotion) {
      where.emotion = emotion
    }
    
    if (type) {
      where.sourceType = type
    }
    
    if (startDate && endDate) {
      where.createdAt = {
        gte: new Date(startDate),
        lte: new Date(endDate)
      }
    }

    // Execute query
    const [memories, total] = await Promise.all([
      db.memory.findMany({
        where,
        orderBy: [
          { importance: 'desc' },
          { createdAt: 'desc' }
        ],
        take: limit,
        skip: offset
      }),
      db.memory.count({ where })
    ])

    // Convert database records to typed objects
    const items = memories.map(memory => ({
      ...memory,
      people: parseJsonSafe(memory.people, []),
      tags: parseJsonSafe(memory.tags, []),
      capturedAt: memory.capturedAt || undefined
    }))

    // Apply people filter (post-query since it's stored as JSON string)
    let filteredItems = items
    if (person) {
      filteredItems = items.filter(memory =>
        memory.people.some((p: string) => 
          p.toLowerCase().includes(person.toLowerCase())
        )
      )
    }

    const filtersApplied = {
      ...(q && { query: q }),
      ...(source && { source }),
      ...(person && { person }),
      ...(emotion && { emotion }),
      ...(startDate && endDate && { timeRange: [new Date(startDate), new Date(endDate)] }),
      ...(type && { type })
    }

    return NextResponse.json({
      items: filteredItems,
      total: person ? filteredItems.length : total,
      filtersApplied
    })

  } catch (error) {
    console.error('Memories API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch memories' },
      { status: 500 }
    )
  }
}