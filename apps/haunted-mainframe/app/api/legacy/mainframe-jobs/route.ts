import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

interface ParsedRecord {
  [key: string]: string | number | Date | null
}

function parseCSV(content: string): ParsedRecord[] {
  const lines = content.split('\n').filter((line) => line.trim() !== '')
  if (lines.length === 0) return []

  const headers = lines[0].split(',').map((h) => h.trim())
  const records: ParsedRecord[] = []

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim())
    const record: ParsedRecord = {}

    for (let j = 0; j < headers.length; j++) {
      const header = headers[j]
      const value = values[j]

      // Parse based on field name
      if (header === 'timestamp') {
        record[header] = new Date(value)
      } else if (header === 'duration_ms') {
        record[header] = parseInt(value) || 0
      } else {
        record[header] = value
      }
    }

    records.push(record)
  }

  return records
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const limit = parseInt(searchParams.get('limit') || '50')

    const filePath = path.join(process.cwd(), 'data', 'mainframe-jobs.csv')

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'Data file not found' }, { status: 404 })
    }

    const content = fs.readFileSync(filePath, 'utf-8')
    const records = parseCSV(content)

    return NextResponse.json({
      data: records.slice(0, limit),
      pagination: {
        page: 1,
        limit,
        total: records.length,
        totalPages: Math.ceil(records.length / limit),
      },
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
