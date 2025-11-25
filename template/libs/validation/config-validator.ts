import { LegacyConfig, FieldType } from '../types/legacy'

export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
  }
}

const VALID_TYPES = ['csv', 'fixedWidth', 'xml', 'json']
const VALID_FIELD_TYPES: FieldType[] = ['string', 'number', 'date', 'boolean']

export function validateConfig(config: unknown): asserts config is LegacyConfig {
  if (!config || typeof config !== 'object') {
    throw new ValidationError('Config must be an object')
  }

  const c = config as Partial<LegacyConfig>

  // Validate id
  if (!c.id || typeof c.id !== 'string' || c.id.trim() === '') {
    throw new ValidationError('Config must have a non-empty string "id" field')
  }

  // Validate type
  if (!c.type || !VALID_TYPES.includes(c.type)) {
    throw new ValidationError(
      `Config type must be one of: ${VALID_TYPES.join(', ')}. Got: ${c.type}`
    )
  }

  // Validate path
  if (!c.path) {
    throw new ValidationError('Config must have a "path" field')
  }
  if (typeof c.path !== 'string' && !Array.isArray(c.path)) {
    throw new ValidationError('Config path must be a string or array of strings')
  }
  if (Array.isArray(c.path) && c.path.some((p) => typeof p !== 'string')) {
    throw new ValidationError('Config path array must contain only strings')
  }

  // Validate schema
  if (!c.schema || !Array.isArray(c.schema) || c.schema.length === 0) {
    throw new ValidationError('Config must have a non-empty "schema" array')
  }

  for (let i = 0; i < c.schema.length; i++) {
    const field = c.schema[i]
    if (!field.name || typeof field.name !== 'string') {
      throw new ValidationError(`Schema field ${i} must have a non-empty string "name"`)
    }
    if (!field.type || !VALID_FIELD_TYPES.includes(field.type)) {
      throw new ValidationError(
        `Schema field "${field.name}" type must be one of: ${VALID_FIELD_TYPES.join(', ')}`
      )
    }
  }

  // Validate options if present
  if (c.options) {
    if (typeof c.options !== 'object') {
      throw new ValidationError('Config options must be an object')
    }
    
    if (c.options.delimiter !== undefined && typeof c.options.delimiter !== 'string') {
      throw new ValidationError('Config options.delimiter must be a string')
    }
    
    if (c.options.widths !== undefined) {
      if (!Array.isArray(c.options.widths)) {
        throw new ValidationError('Config options.widths must be an array')
      }
      if (c.options.widths.some((w) => typeof w !== 'number' || w <= 0)) {
        throw new ValidationError('Config options.widths must contain only positive numbers')
      }
    }
    
    if (c.options.encoding !== undefined && typeof c.options.encoding !== 'string') {
      throw new ValidationError('Config options.encoding must be a string')
    }
    
    if (c.options.dateFormat !== undefined && typeof c.options.dateFormat !== 'string') {
      throw new ValidationError('Config options.dateFormat must be a string')
    }
  }
}
