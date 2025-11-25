import { NextResponse } from 'next/server'
import { getRegistry } from '@/libs/registry'

export async function GET() {
  try {
    const registry = getRegistry()
    await registry.discover()

    const sources = registry.getAll()

    return NextResponse.json({
      sources: sources.map((config) => ({
        id: config.id,
        type: config.type,
        schema: config.schema,
      })),
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
