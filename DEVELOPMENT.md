# Development Guide

## Architecture Overview

GrimoireStack follows a monorepo architecture with a shared template and multiple apps.

### Core Concepts

1. **Legacy Source Config**: JSON files that describe legacy data sources
2. **Registry**: Discovers and manages legacy source configurations
3. **Adapters**: Parse different data formats (CSV, XML, JSON, etc.)
4. **API Layer**: REST endpoints for accessing legacy data
5. **Frontend**: React/Next.js UI for viewing and interacting with data

## Development Workflow

### Adding a New Legacy Source

1. Create a config file in `template/configs/legacy-sources/`:

```json
{
  "id": "my-source",
  "type": "csv",
  "path": "my-data.csv",
  "schema": [
    {
      "name": "field_name",
      "type": "string",
      "description": "Field description"
    }
  ],
  "options": {
    "delimiter": ",",
    "encoding": "utf-8"
  }
}
```

2. Add your data file to `template/data/`

3. Restart the dev server - the source will be auto-discovered

### Creating a New Parser Adapter

1. Create a new file in `template/libs/parsers/`:

```typescript
import { LegacyConfig, ParsedRecord } from '../types/legacy'

export class MyAdapter {
  async load(config: LegacyConfig): Promise<ParsedRecord[]> {
    // Implement your parsing logic
    return []
  }
}
```

2. Update the API routes to use your adapter:

```typescript
if (config.type === 'mytype') {
  const adapter = new MyAdapter()
  records = await adapter.load(config)
}
```

### Adding a New UI Component

1. Create component in `template/components/`:

```typescript
interface MyComponentProps {
  // Define props
}

export function MyComponent({ }: MyComponentProps) {
  return <div>My Component</div>
}
```

2. Use in pages:

```typescript
import { MyComponent } from '@/components/MyComponent'
```

### Creating a New App

1. Create app directory:

```bash
mkdir -p apps/my-app/app
```

2. Add `package.json`:

```json
{
  "name": "@grimoirestack/my-app",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3003"
  },
  "dependencies": {
    "@grimoirestack/template": "*",
    "next": "14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

3. Add `next.config.js`:

```javascript
module.exports = {
  reactStrictMode: true,
  transpilePackages: ['@grimoirestack/template'],
}
```

4. Create pages in `apps/my-app/app/`

## Code Organization

### Template Structure

```
template/
├── app/              # Next.js pages and API routes
├── components/       # Reusable UI components
├── libs/            # Business logic and utilities
│   ├── types/       # TypeScript type definitions
│   ├── registry/    # Source registry
│   ├── validation/  # Config validation
│   └── parsers/     # Data format adapters
├── configs/         # Legacy source configurations
└── data/           # Sample data files
```

### Naming Conventions

- **Files**: kebab-case (e.g., `csv-adapter.ts`)
- **Components**: PascalCase (e.g., `MetricCard.tsx`)
- **Types**: PascalCase (e.g., `LegacyConfig`)
- **Functions**: camelCase (e.g., `validateConfig`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `VALID_TYPES`)

## Testing

### Running Tests

```bash
npm test
```

### Writing Tests

Create test files next to source files with `.test.ts` extension:

```typescript
import { validateConfig } from './config-validator'

describe('validateConfig', () => {
  it('should validate a valid config', () => {
    const config = {
      id: 'test',
      type: 'csv',
      path: 'test.csv',
      schema: [{ name: 'field', type: 'string' }]
    }
    expect(() => validateConfig(config)).not.toThrow()
  })
})
```

## Debugging

### Enable Debug Logging

Add to your API routes:

```typescript
console.log('Debug:', { config, records })
```

### Check Server Logs

The dev server logs appear in the terminal where you ran `npm run dev`.

### Inspect API Responses

Use browser DevTools Network tab or curl:

```bash
curl -v http://localhost:3000/api/legacy/sample-logs
```

## Common Issues

### Port Already in Use

Change the port in `template/package.json`:

```json
"dev": "next dev -p 3005"
```

### Module Not Found

Ensure path aliases are correct in `tsconfig.json`:

```json
"paths": {
  "@/*": ["./*"]
}
```

### Config Not Discovered

1. Check file is in `template/configs/legacy-sources/`
2. Ensure file has `.json` extension
3. Validate JSON syntax
4. Restart dev server

### CSV Parsing Issues

1. Check delimiter in config matches data
2. Verify encoding (default is UTF-8)
3. Ensure header row exists
4. Check for special characters

## Performance Tips

1. **Pagination**: Always use pagination for large datasets
2. **Caching**: Consider caching parsed data in production
3. **Lazy Loading**: Load data only when needed
4. **Indexing**: For large datasets, consider database storage

## Security Considerations

1. **Input Validation**: Always validate config files
2. **Path Traversal**: Validate file paths to prevent directory traversal
3. **File Size**: Limit file sizes to prevent DoS
4. **Error Messages**: Don't expose sensitive paths in errors

## Contributing

1. Follow the existing code style
2. Add TypeScript types for all new code
3. Write tests for new features
4. Update documentation
5. Run linter before committing: `npm run lint`

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- Project steering files in `.kiro/steering/`
