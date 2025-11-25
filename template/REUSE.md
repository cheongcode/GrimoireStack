# Reusing GrimoireStack Template

This document explains how apps can reuse logic from the GrimoireStack template.

## Importing Shared Libraries

Apps can import shared libraries from the template:

```typescript
// Import types
import { LegacyConfig, ParsedRecord } from '@grimoirestack/template/libs/types/legacy'

// Import registry
import { getRegistry } from '@grimoirestack/template/libs/registry'

// Import parsers
import { CSVAdapter } from '@grimoirestack/template/libs/parsers/csv-adapter'

// Import validation
import { validateConfig } from '@grimoirestack/template/libs/validation/config-validator'
```

## Importing UI Components

Apps can import shared UI components:

```typescript
import { Table } from '@grimoirestack/template/components/Table'
import { MetricCard } from '@grimoirestack/template/components/MetricCard'
import { Layout } from '@grimoirestack/template/components/Layout'
```

## Using the Registry

The registry automatically discovers legacy source configs:

```typescript
import { getRegistry } from '@grimoirestack/template/libs/registry'

// Get the singleton registry instance
const registry = getRegistry()

// Discover configs from template/configs/legacy-sources
await registry.discover()

// Get all sources
const sources = registry.getAll()

// Get a specific source
const config = registry.get('source-id')
```

## Creating Custom Adapters

To support additional data formats, create a new adapter:

```typescript
import { LegacyConfig, ParsedRecord } from '@grimoirestack/template/libs/types/legacy'

export class CustomAdapter {
  async load(config: LegacyConfig): Promise<ParsedRecord[]> {
    // Your parsing logic here
    return []
  }
}
```

## App Structure

Apps should follow this structure:

```
apps/your-app/
  ├── package.json          # Depends on @grimoirestack/template
  ├── configs/              # App-specific configs
  │   └── legacy-sources/
  ├── data/                 # App-specific data
  └── app/                  # App-specific UI (can override template)
```

## Overriding Styles

Apps can override template styles by:

1. Creating their own `globals.css`
2. Using CSS modules for component-specific styles
3. Using inline styles or CSS-in-JS libraries
