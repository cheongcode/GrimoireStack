# GrimoireStack Legacy Sources - Migration Notes

## Overview

This document tracks all legacy data sources configured across the GrimoireStack project, including the template and all apps. Use this as a reference when migrating, updating schemas, or adding new sources.

**Last Updated**: 2024-11-25

---

## Legacy Sources Inventory

### Template Sources

| Source ID | Type | Path | Schema Fields | Notes |
|-----------|------|------|---------------|-------|
| sample-logs | csv | `template/data/sample-logs.csv` | timestamp (date), level (string), message (string), user_id (number) | Demo source for template testing |
| mainframe-jobs | csv | `apps/haunted-mainframe/data/mainframe-jobs.csv` | job_id (string), timestamp (date), status (string), duration_ms (number), user (string) | Shared reference to Haunted Mainframe jobs |
| mainframe-errors | csv | `apps/haunted-mainframe/data/mainframe-errors.csv` | timestamp (date), error_code (string), severity (string), message (string), job_id (string) | Shared reference to Haunted Mainframe errors |

### Haunted Mainframe App Sources

| Source ID | Type | Path | Schema Fields | Notes |
|-----------|------|------|---------------|-------|
| mainframe-jobs | csv | `apps/haunted-mainframe/data/mainframe-jobs.csv` | job_id (string), timestamp (date), status (string), duration_ms (number), user (string) | Mainframe job execution logs with spooky theme |
| mainframe-errors | csv | `apps/haunted-mainframe/data/mainframe-errors.csv` | timestamp (date), error_code (string), severity (string), message (string), job_id (string) | Mainframe error logs with haunted error codes |

---

## Recent Changes

### 2024-11-25 - Haunted Mainframe Configuration Added

**New Sources:**
- ✅ `mainframe-jobs` - Added to `apps/haunted-mainframe/configs/legacy-sources/`
  - 5 fields: job_id, timestamp, status, duration_ms, user
  - CSV format with UTF-8 encoding
  - Points to `apps/haunted-mainframe/data/mainframe-jobs.csv`

**Status Values:**
- SUCCESS, FAILED, RUNNING, ABORTED

**Severity Levels (for errors):**
- CRITICAL, ERROR, WARNING

---

## Schema Details

### sample-logs (Template Demo)

```json
{
  "id": "sample-logs",
  "type": "csv",
  "fields": 4,
  "delimiter": ",",
  "encoding": "utf-8"
}
```

**Fields:**
- `timestamp` (date) - Log entry timestamp
- `level` (string) - Log level
- `message` (string) - Log message
- `user_id` (number) - User ID

---

### mainframe-jobs (Haunted Mainframe)

```json
{
  "id": "mainframe-jobs",
  "type": "csv",
  "fields": 5,
  "delimiter": ",",
  "encoding": "utf-8"
}
```

**Fields:**
- `job_id` (string) - Unique job identifier from the haunted mainframe
- `timestamp` (date) - Job execution timestamp from beyond
- `status` (string) - Job completion status (SUCCESS, FAILED, RUNNING, ABORTED)
- `duration_ms` (number) - Job runtime in milliseconds
- `user` (string) - Spectral user who submitted the job

**API Endpoints:**
- `GET /api/legacy/mainframe-jobs` - List all jobs with pagination
- `GET /api/legacy/mainframe-jobs/summary` - Job statistics

---

### mainframe-errors (Haunted Mainframe)

```json
{
  "id": "mainframe-errors",
  "type": "csv",
  "fields": 5,
  "delimiter": ",",
  "encoding": "utf-8"
}
```

**Fields:**
- `timestamp` (date) - Error occurrence timestamp
- `error_code` (string) - Haunted system error code
- `severity` (string) - Error severity level (CRITICAL, ERROR, WARNING)
- `message` (string) - Spooky error description
- `job_id` (string) - Related job identifier

**API Endpoints:**
- `GET /api/legacy/mainframe-errors` - List all errors with pagination
- `GET /api/legacy/mainframe-errors/summary` - Error statistics

---

## Migration Guidelines

### Adding a New Legacy Source

1. Create config file in appropriate location:
   - Template: `template/configs/legacy-sources/<source-id>.json`
   - App-specific: `apps/<app-name>/configs/legacy-sources/<source-id>.json`

2. Add data file:
   - Template: `template/data/<filename>`
   - App-specific: `apps/<app-name>/data/<filename>`

3. Ensure config includes:
   - Unique `id`
   - Valid `type` (csv, fixedWidth, xml, json)
   - Correct `path` (relative to data directory)
   - Complete `schema` with field types
   - Appropriate `options` (delimiter, encoding, etc.)

4. Update this document with the new source

### Breaking Changes to Watch For

⚠️ **Schema Changes**: Modifying field names or types in existing sources will break API consumers
⚠️ **Path Changes**: Moving data files requires updating config paths
⚠️ **Delimiter Changes**: Changing CSV delimiters requires data file updates

### Config Validation

All configs are validated on startup. Common errors:
- Missing required fields (id, type, path, schema)
- Invalid field types (must be: string, number, date, boolean)
- Invalid source types (must be: csv, fixedWidth, xml, json)
- File not found at specified path

---

## Source Discovery

The registry auto-discovers sources from:
- `template/configs/legacy-sources/*.json`
- `apps/*/configs/legacy-sources/*.json`

Restart the dev server after adding new configs.

---

## Data File Locations

```
template/data/
  └── sample-logs.csv

apps/haunted-mainframe/data/
  ├── mainframe-jobs.csv
  └── mainframe-errors.csv
```

---

## Future Sources (Planned)

- **Zombie CMS**: Blog posts and tags (pending implementation)
- **Fixed-width format**: Legacy mainframe dumps
- **XML/RSS feeds**: Blog exports
- **JSON exports**: API snapshots
