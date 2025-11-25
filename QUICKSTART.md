# GrimoireStack Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed

## Installation

```bash
# Install dependencies
npm install
```

## Running the Application

### Template (Main Application)

```bash
npm run dev
```

Visit http://localhost:3000 to see:
- Home page with link to legacy sources
- Sources list page showing discovered CSV sources
- Source detail page with data table and pagination

### Demo Apps

```bash
# Haunted Mainframe Monitor (port 3001) - FULLY IMPLEMENTED! 👻
npm run dev:haunted

# Zombie CMS Revival (port 3002)
npm run dev:zombie
```

**Haunted Mainframe Features:**
- 👻 Spooky terminal-style dashboard
- 📊 Real-time job and error monitoring  
- ⚠️ Automatic error spike detection
- 🎨 Green glow effects and haunted theme
- 💼 25 mainframe jobs with varied statuses
- 🔥 20 error records with spikes
- 📈 4 metric cards showing system health

## Viewing Sample Data

1. Start the dev server: `npm run dev`
2. Navigate to http://localhost:3000
3. Click "View Legacy Sources"
4. Click on "sample-logs" to see the CSV data rendered in a table
5. Use pagination controls to navigate through records

## Sample Data Location

- Config: `template/configs/legacy-sources/sample-logs.json`
- Data: `template/data/sample-logs.csv`

## API Endpoints

Test the API directly:

```bash
# List all sources
curl http://localhost:3000/api/legacy

# Get records from sample-logs
curl http://localhost:3000/api/legacy/sample-logs

# Get summary statistics
curl http://localhost:3000/api/legacy/sample-logs/summary

# Pagination
curl "http://localhost:3000/api/legacy/sample-logs?page=1&limit=5"

# Filtering
curl "http://localhost:3000/api/legacy/sample-logs?filterField=level&filterValue=ERROR"
```

## Adding Your Own Legacy Source

1. Create a config file in `template/configs/legacy-sources/your-source.json`:

```json
{
  "id": "your-source",
  "type": "csv",
  "path": "your-data.csv",
  "schema": [
    {
      "name": "field1",
      "type": "string",
      "description": "Description"
    }
  ],
  "options": {
    "delimiter": ","
  }
}
```

2. Add your CSV file to `template/data/your-data.csv`

3. Restart the dev server

4. Your source will appear in the sources list!

## Project Structure

```
template/          # Core framework
  ├── app/        # Next.js pages and API routes
  ├── components/ # Shared UI components
  ├── libs/       # Shared libraries (parsers, types, registry)
  ├── configs/    # Legacy source configurations
  └── data/       # Sample data files

apps/
  ├── haunted-mainframe/  # Demo app 1
  └── zombie-cms/         # Demo app 2
```

## Troubleshooting

### Port already in use

If port 3000 is already in use, you can change it:

```bash
# In template/package.json, change:
"dev": "next dev -p 3005"
```

### Dependencies not found

```bash
npm install
```

### TypeScript errors

```bash
# Check for errors
npm run lint --workspace=template
```

## Next Steps

- Read `REUSE.md` to learn how to reuse template components in your apps
- Check `IMPLEMENTATION_STATUS.md` for detailed implementation status
- Explore the steering files in `.kiro/steering/` for project standards
