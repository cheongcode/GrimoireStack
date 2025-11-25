# GrimoireStack Core – Tasks

## 1. Baseline project setup

- [ ] 1.1 Create Next.js monorepo structure with `/template` and `/apps` folders.
- [ ] 1.2 Configure TypeScript, ESLint, and Prettier for the entire repo.
- [ ] 1.3 Add basic `npm` scripts for dev, build, and test.

## 2. Legacy config + parser foundation

- [ ] 2.1 Define TypeScript types for `LegacyConfig` and `ParsedRecord`.
- [ ] 2.2 Implement a registry that discovers configs in `template/configs/legacy-sources`.
- [ ] 2.3 Implement validation for configs with clear error messages.
- [ ] 2.4 Implement a basic CSV adapter that reads sample CSV data.

## 3. API endpoints

- [ ] 3.1 Implement `GET /api/legacy/:id` endpoint using the registry and adapters.
- [ ] 3.2 Add pagination and simple filtering to the endpoint.
- [ ] 3.3 Implement `GET /api/legacy/:id/summary` returning basic metrics.

## 4. Frontend skeleton

- [ ] 4.1 Implement a "Sources" list page showing discovered legacy sources.
- [ ] 4.2 Implement a "Source detail" page that renders a table of records.
- [ ] 4.3 Create shared UI components (layout shell, table, metric cards) in `template/frontend/components`.

## 5. Reuse in apps

- [ ] 5.1 Document how apps import logic from `template/libs` and `template/frontend/components`.
- [ ] 5.2 Create minimal example wiring in `/apps/haunted-mainframe` that uses the template.
- [ ] 5.3 Create minimal example wiring in `/apps/zombie-cms` that uses the template.

## 6. Kiro integration

- [ ] 6.1 Verify `.kiro/steering` files are recognized and refine them with Kiro.
- [ ] 6.2 Create Kiro agent hooks for tests and doc sync (see `.kiro/hooks`).
- [ ] 6.3 Configure MCP servers in `.kiro/settings/mcp.json` to support architecture / documentation queries.
