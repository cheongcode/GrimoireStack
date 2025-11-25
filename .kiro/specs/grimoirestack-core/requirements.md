# GrimoireStack Core – Requirements

## Legacy source configuration

WHEN a developer defines a legacy source config in `template/configs/legacy-sources`
THE SYSTEM SHALL validate the config structure and surface clear errors for missing or invalid fields.

WHEN a legacy source config is valid
THE SYSTEM SHALL register the source and make its data available through a typed adapter.

## Parsing and normalization

WHEN a legacy source is of type `csv`
THE SYSTEM SHALL read records using the configured delimiter, header row, and field mapping.

WHEN a legacy source is of type `fixedWidth`
THE SYSTEM SHALL read records using the configured column widths and character encoding.

WHEN a legacy source is of type `xml` or `rss`
THE SYSTEM SHALL map XML nodes to logical fields as defined in the config schema.

WHEN records are parsed from a legacy source
THE SYSTEM SHALL normalize them into a common typed record shape for downstream use.

## API generation

WHEN at least one legacy source is registered
THE SYSTEM SHALL expose REST endpoints under `/api/legacy/<source-id>` to list, filter, and page through records.

WHEN an API consumer requests invalid filters or pagination parameters
THE SYSTEM SHALL return a structured error response with HTTP 400 status.

## Frontend template

WHEN a new app is created from the GrimoireStack template
THE SYSTEM SHALL provide a working frontend that:
- Lists registered sources.
- Displays records in a table.
- Shows basic aggregate metrics for selected sources.

WHEN a legacy source is selected in the UI
THE SYSTEM SHALL display data fetched via the corresponding API endpoints.

## Reuse across apps

WHEN a new app is added under `/apps/<app-name>`
THE SYSTEM SHALL allow that app to reuse:
- Parser adapters from `template/libs/parsers`.
- Shared UI components from `template/frontend/components`.
- Shared types and utilities.

WHEN an app needs to override styling or copy
THE SYSTEM SHALL allow local overrides without breaking the template.

## Developer experience

WHEN a developer runs the local dev environment
THE SYSTEM SHALL allow them to start the template and both apps with minimal commands and clear instructions.

WHEN Kiro executes tasks for this spec
THE SYSTEM SHALL generate code that respects the steering files, spec requirements, and established folder structure.
