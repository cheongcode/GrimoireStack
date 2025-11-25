
### 2.4 `.kiro/steering/legacy-wrapping-standards.md`

```md
---
inclusion: always
---

# Legacy Wrapping Standards

This steering file defines how GrimoireStack wraps “legacy systems” into a consistent modern interface.

## Legacy source model

Each legacy source is described by a config document in `template/configs/legacy-sources` or `apps/*/configs` with fields like:

- `id`: stable identifier string.
- `type`: csv | fixedWidth | xml | json.
- `path`: relative path to data file(s) under `data/`.
- `schema`: logical fields (name, type, description).
- `parsing`: format-specific options (delimiter, width map, date format, encoding).

## Parser adapters

- All adapters implement a shared interface, e.g.:

  - `parseToRows(config) -> array of typed records`
  - `inferSchema(file) -> suggested schema for config`

- Kiro should always:
  - Prefer reusing shared parsing helpers.
  - Generate tests for new adapters.
  - Keep adapters pure and deterministic.

## API conventions

- REST-style endpoints under `/api/legacy/<source-id>` for general access.
- For the two demo apps:
  - Haunted Mainframe:
    - `/api/mainframe/jobs`
    - `/api/mainframe/errors`
  - Zombie CMS:
    - `/api/cms/posts`
    - `/api/cms/tags`

Responses should be typed, with explicit status codes and simple error envelopes.

## AI helper expectations

When generating code around legacy sources, the agent should:

- Respect the declared schema in config files.
- Add validation and error handling around suspicious records.
- Prefer adding small utilities (e.g. anomaly detection helpers) into `libs` instead of inline logic.
