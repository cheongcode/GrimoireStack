---
inclusion: always
---

# Technology Stack

## Languages

- TypeScript for all application logic.
- Minimal shell / Python scripts only for data generation (if needed).

## Frontend

- Next.js (App Router) with React, TypeScript.
- Component layer organised under `/template/frontend` and `/apps/*/frontend`.
- Styling:
  - Tailwind CSS for layout and utility classes.
  - Custom spooky design tokens (colors, typography) defined centrally.
- Charts / visuals:
  - Lightweight chart library (e.g. Recharts or Chart.js) for dashboards.

## Backend

- Next.js API routes in `/template/backend` and `/apps/*/backend`.
- Shared domain logic under `/template/libs` reused by apps.
- Simple persistence:
  - SQLite by default for local demo.
  - ORM: Prisma or Drizzle (single schema file in `/template/backend/db`).

## Data sources

- Legacy-like sources defined via configuration in `/template/configs`:
  - CSV, fixed-width, XML/RSS, JSON.
- Parser adapters in `/template/libs/parsers`.

## Testing & quality

- Unit tests: Jest / Vitest for TypeScript.
- Linting: ESLint + Prettier.
- Basic CI assumptions: `npm test`, `npm run lint`, `npm run build`.

## Kiro-specific setup

- Steering docs live in `.kiro/steering`.
- Specs live in `.kiro/specs`.
- Hooks live in `.kiro/hooks`.
- MCP configuration stored in `.kiro/settings/mcp.json`.

## Non-functional constraints

- Local dev setup should run with:
  - `npm install`
  - `npm run dev`
- No external cloud infra required to evaluate the project.
- Code should be readable and generated in small, consistent modules so Kiro can refactor safely.
