# Haunted Mainframe Monitor – Design

## Overview

The Haunted Mainframe Monitor is a Next.js application that reuses the GrimoireStack template to create a spooky-themed mainframe monitoring dashboard. It demonstrates template reusability while providing an immersive haunted terminal experience.

## Architecture

### Application Structure

```
apps/haunted-mainframe/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with spooky theme
│   ├── page.tsx           # Dashboard with jobs + errors
│   └── globals.css        # Haunted theme styles
├── configs/               # Legacy source configs
│   └── legacy-sources/
│       ├── mainframe-jobs.json
│       └── mainframe-errors.json
├── data/                  # Sample mainframe data
│   ├── mainframe-jobs.csv
│   └── mainframe-errors.csv
├── components/            # App-specific components
│   ├── JobsTable.tsx     # Jobs display
│   └── ErrorSpikes.tsx   # Error visualization
├── package.json
├── tsconfig.json
└── next.config.js
```

### Template Dependencies

The app imports from `@grimoirestack/template`:
- **Types**: `LegacyConfig`, `ParsedRecord`
- **Registry**: `getRegistry()` for config discovery
- **Parsers**: `CSVAdapter` for data loading
- **Components**: `Table`, `MetricCard`, `Layout`
- **Validation**: `validateConfig()`

## Components and Interfaces

### Dashboard Page (`app/page.tsx`)

Main dashboard that displays:
- Job statistics (total jobs, failed jobs)
- Recent jobs table
- Error spike indicators
- Spooky themed layout

**Data Flow:**
1. Fetch job data from `/api/legacy/mainframe-jobs`
2. Fetch error data from `/api/legacy/mainframe-errors`
3. Calculate statistics
4. Render metrics and tables

### JobsTable Component

Displays mainframe jobs in a terminal-style table.

**Props:**
```typescript
interface JobsTableProps {
  jobs: ParsedRecord[]
  loading?: boolean
}
```

**Features:**
- Status color coding (green=SUCCESS, red=FAILED, yellow=RUNNING)
- Monospace font
- Glow effects on hover

### ErrorSpikes Component

Visualizes error frequency over time.

**Props:**
```typescript
interface ErrorSpikesProps {
  errors: ParsedRecord[]
}
```

**Features:**
- Groups errors by hour/day
- Highlights spikes (>threshold)
- Shows critical errors prominently

## Data Models

### Mainframe Jobs CSV Schema

```json
{
  "id": "mainframe-jobs",
  "type": "csv",
  "path": "mainframe-jobs.csv",
  "schema": [
    {
      "name": "job_id",
      "type": "string",
      "description": "Unique job identifier"
    },
    {
      "name": "timestamp",
      "type": "date",
      "description": "Job execution time"
    },
    {
      "name": "status",
      "type": "string",
      "description": "Job completion status"
    },
    {
      "name": "duration_ms",
      "type": "number",
      "description": "Job runtime in milliseconds"
    },
    {
      "name": "user",
      "type": "string",
      "description": "User who submitted the job"
    }
  ],
  "options": {
    "delimiter": ","
  }
}
```

### Mainframe Errors CSV Schema

```json
{
  "id": "mainframe-errors",
  "type": "csv",
  "path": "mainframe-errors.csv",
  "schema": [
    {
      "name": "timestamp",
      "type": "date",
      "description": "Error occurrence time"
    },
    {
      "name": "error_code",
      "type": "string",
      "description": "System error code"
    },
    {
      "name": "severity",
      "type": "string",
      "description": "Error severity level"
    },
    {
      "name": "message",
      "type": "string",
      "description": "Error description"
    },
    {
      "name": "job_id",
      "type": "string",
      "description": "Related job ID if applicable"
    }
  ],
  "options": {
    "delimiter": ","
  }
}
```

## Styling and Theme

### Color Palette

- **Background**: `#0a0a0a` (near black)
- **Text**: `#00ff00` (terminal green)
- **Glow**: `0 0 10px #00ff00` (green glow effect)
- **Error**: `#ff0000` (red)
- **Warning**: `#ffff00` (yellow)
- **Success**: `#00ff00` (green)

### Typography

- **Font Family**: `'Courier New', monospace`
- **Headings**: Bold with text-shadow glow
- **Body**: Regular weight, line-height 1.6

### Layout

- Dark background throughout
- Green borders on cards
- Glowing hover effects
- Terminal-style spacing

## Error Handling

### Config Validation

- Validate schemas match expected fields
- Check CSV files exist in data directory
- Surface clear errors if configs are malformed

### Data Loading

- Handle missing CSV files gracefully
- Show loading states while fetching
- Display error messages if API fails

### Empty States

- Show "No jobs found" if data is empty
- Provide helpful messages for missing data

## Testing Strategy

### Manual Testing

- Verify dashboard loads with sample data
- Check job table displays all fields correctly
- Confirm error spikes are calculated properly
- Test responsive layout on different screen sizes
- Validate spooky theme is applied consistently

### Data Validation

- Ensure CSV parsing handles all field types
- Verify date parsing works correctly
- Check number fields are parsed as numbers
- Confirm status values are recognized

## Performance Considerations

- Use pagination for large job lists
- Limit error spike calculations to recent data
- Cache parsed CSV data in production
- Lazy load components when possible

## Accessibility

- Ensure sufficient contrast despite dark theme
- Provide text alternatives for visual indicators
- Support keyboard navigation
- Use semantic HTML elements

## Deployment

The app runs on port 3001 to avoid conflicts with the template (port 3000).

**Start command:**
```bash
npm run dev:haunted
```

**Build command:**
```bash
npm run build --workspace=@grimoirestack/haunted-mainframe
```
