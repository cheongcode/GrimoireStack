import { NextRequest, NextResponse } from 'next/server'
import { getRegistry } from '@/libs/registry'
import { CSVAdapter } from '@/libs/parsers/csv-adapter'

export async function GET(
  request: NextRequest,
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

    // Get query parameters for pagination and filtering
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const filterField = searchParams.get('filterField')
    const filterValue = searchParams.get('filterValue')

    if (page < 1 || limit < 1 || limit > 1000) {
      return NextResponse.json(
        { error: 'Invalid pagination parameters. Page must be >= 1, limit must be 1-1000' },
        { status: 400 }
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

    // Apply filtering
    if (filterField && filterValue) {
      records = records.filter((record) => {
        const value = record[filterField]
        return value !== null && value !== undefined && String(value).includes(filterValue)
      })
    }

    // Apply pagination
    const total = records.length
    const start = (page - 1) * limit
    const end = start + limit
    const paginatedRecords = records.slice(start, end)

    return NextResponse.json({
      data: paginatedRecords,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
