import { LegacyConfig, ParsedRecord, FieldType } from '../types/legacy'
import fs from 'fs'
import path from 'path'

export class CSVAdapter {
  async load(config: LegacyConfig): Promise<ParsedRecord[]> {
    if (config.type !== 'csv') {
      throw new Error(`CSVAdapter can only handle csv type, got: ${config.type}`)
    }

    const filePath = Array.isArray(config.path) ? config.path[0] : config.path
    const fullPath = path.join(process.cwd(), 'data', filePath)

    if (!fs.existsSync(fullPath)) {
      throw new Error(`CSV file not found: ${fullPath}`)
    }

    const content = fs.readFileSync(fullPath, 'utf-8')
    const delimiter = config.options?.delimiter || ','
    
    const lines = content.split('\n').filter((line) => line.trim() !== '')
    
    if (lines.length === 0) {
      return []
    }

    // Parse header
    const headers = this.parseLine(lines[0], delimiter)
    
    // Parse data rows
    const records: ParsedRecord[] = []
    
    for (let i = 1; i < lines.length; i++) {
      const values = this.parseLine(lines[i], delimiter)
      const record: ParsedRecord = {}
      
      for (let j = 0; j < headers.length && j < values.length; j++) {
        const fieldName = headers[j]
        const schemaField = config.schema.find((f) => f.name === fieldName)
        
        if (schemaField) {
          record[fieldName] = this.parseValue(values[j], schemaField.type)
        } else {
          record[fieldName] = values[j]
        }
      }
      
      records.push(record)
    }

    return records
  }

  private parseLine(line: string, delimiter: string): string[] {
    const result: string[] = []
    let current = ''
    let inQuotes = false

    for (let i = 0; i < line.length; i++) {
      const char = line[i]

      if (char === '"') {
        inQuotes = !inQuotes
      } else if (char === delimiter && !inQuotes) {
        result.push(current.trim())
        current = ''
      } else {
        current += char
      }
    }

    result.push(current.trim())
    return result
  }

  private parseValue(value: string, type: FieldType): string | number | Date | boolean | null {
    const trimmed = value.trim()

    if (trimmed === '' || trimmed.toLowerCase() === 'null') {
      return null
    }

    switch (type) {
      case 'number':
        const num = Number(trimmed)
        return isNaN(num) ? null : num
      case 'boolean':
        return trimmed.toLowerCase() === 'true'
      case 'date':
        const date = new Date(trimmed)
        return isNaN(date.getTime()) ? null : date
      case 'string':
      default:
        return trimmed
    }
  }
}
