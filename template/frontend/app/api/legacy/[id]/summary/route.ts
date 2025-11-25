import { NextRequest, NextResponse } from 'next/server'
import { getRegistry } from '@/libs/registry'
import { CSVAdapter } from '@/libs/parsers/csv-adapter'

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const registry = getRegistry()
    await registry.discover()

    const config = registry.get(params.id)

    if (!config) {
      return NextResponse.json(
        { error: `Legacy source not found: ${params.id}` },
        { status: 404 }
      )
    }

    // Load data using appropriate adapter
    let records
    if (config.type === 'csv') {
      const adapter = new CSVAdapter()
      records = await adapter.load(config)
    } else {
      return NextResponse.json(
        { error: `Adapter not implemented for type: ${config.type}` },
        { status: 501 }
      )
    }

    // Calculate basic metrics
    const totalRecords = records.length
    const fields = config.schema.map((f) => f.name)
    
    // Count non-null values per field
    const fieldStats: Record<string, { nonNull: number; nullCount: number }> = {}
    
    for (const field of fields) {
      fieldStats[field] = { nonNull: 0, nullCount: 0 }
    }

    for (const record of records) {
      for (const field of fields) {
        if (record[field] !== null && record[field] !== undefined) {
          fieldStats[field].nonNull++
        } else {
          fieldStats[field].nullCount++
        }
      }
    }

    return NextResponse.json({
      id: config.id,
      type: config.type,
      totalRecords,
      fields: config.schema,
      fieldStats,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
