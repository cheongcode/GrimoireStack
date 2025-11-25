# GrimoireStack Core – Design

## Architecture overview

GrimoireStack is a monorepo with three major concerns:

1. **Template core (`/template`)**
   - Defines shared domain logic for legacy sources.
   - Exposes a base frontend + backend implementation.

2. **App layer (`/apps/haunted-mainframe`, `/apps/zombie-cms`)**
   - Each app depends on the template core.
   - Each app provides its own configs, data, and themed UI.

3. **Kiro integration (`.kiro`)**
   - Steering for product, tech, structure, and domain standards.
   - Specs for template core and each app.
   - Hooks for automation and quality.
   - MCP config for external tools.

### Legacy source model

- Config format: JSON or YAML parsed by TypeScript.
- Example fields:
  - `id: string`
  - `type: "csv" | "fixedWidth" | "xml" | "json"`
  - `path: string | string[]`
  - `schema: { name: string; type: "string" | "number" | "date" | "boolean"; description?: string }[]`
  - `options: { delimiter?: string; widths?: number[]; encoding?: string; dateFormat?: string }`

- Validation:
  - Performed on startup and via a small CLI or script.
  - Fail fast with readable errors if configs are invalid.

### Parser adapter layer

- Location: `template/libs/parsers`.
- Interface (pseudo-code):

  ```ts
  export interface LegacySourceAdapter {
    id: string;
    load(config: LegacyConfig): Promise<ParsedRecord[]>;
    inferSchema?(samplePath: string): Promise<SchemaSuggestion>;
  }
