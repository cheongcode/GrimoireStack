export type FieldType = 'string' | 'number' | 'date' | 'boolean'

export interface SchemaField {
  name: string
  type: FieldType
  description?: string
}

export interface LegacyConfig {
  id: string
  type: 'csv' | 'fixedWidth' | 'xml' | 'json'
  path: string | string[]
  schema: SchemaField[]
  options?: {
    delimiter?: string
    widths?: number[]
    encoding?: string
    dateFormat?: string
  }
}

export interface ParsedRecord {
  [key: string]: string | number | Date | boolean | null
}

export interface SchemaSuggestion {
  fields: SchemaField[]
  confidence: number
}
