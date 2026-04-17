import { NextRequest, NextResponse } from 'next/server'
import { searchMemories } from '@/lib/search'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, filters = {} } = body

    if (!query && Object.keys(filters).length === 0) {
      return NextResponse.json(
        { error: 'Query or filters required' },
        { status: 400 }
      )
    }

    const results = await searchMemories(query, filters)

    return NextResponse.json(results)

  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}