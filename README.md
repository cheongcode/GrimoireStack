# GrimoireStack

A modern full-stack application framework for resurrecting legacy systems. GrimoireStack provides a structured way to wrap legacy data sources (CSV, fixed-width, XML, JSON) in a modern TypeScript/Next.js interface.

## Project Structure

```
.kiro/                      # Kiro configuration (steering, specs, hooks, MCP)
template/                   # Core skeleton and shared components
  ├── backend/             # Backend API logic
  ├── frontend/            # Next.js App Router frontend
  ├── configs/             # Legacy source configurations
  ├── data/                # Sample data files
  └── libs/                # Shared libraries (parsers, types, registry)
apps/
  ├── haunted-mainframe/   # Application 1
  └── zombie-cms/          # Application 2
```

## Getting Started

See [QUICKSTART.md](./QUICKSTART.md) for detailed setup instructions.

### Quick Start

```bash
# Install dependencies
npm install

# Run the template
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### Run Demo Apps

```bash
# Haunted Mainframe Monitor (port 3001)
npm run dev:haunted

# Zombie CMS Revival (port 3002)
npm run dev:zombie
```

**Haunted Mainframe** features:
- 👻 Spooky terminal-style dashboard
- 📊 Real-time job and error monitoring
- ⚠️ Automatic error spike detection
- 🎨 Green glow effects and haunted theme
- 25 mainframe jobs + 20 error records

### Adding Legacy Sources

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

2. Add your data file to `template/data/your-data.csv`

3. The source will automatically appear in the UI

## Features

- ✅ **Type-safe legacy source configuration** with validation
- ✅ **Automatic source discovery** from config files
- ✅ **CSV parser adapter** with configurable delimiters
- ✅ **REST API** with pagination and filtering
- ✅ **React frontend** with source list and detail views
- ✅ **Shared UI components** (Table, MetricCard, Layout)
- ✅ **Monorepo structure** for template reuse across apps
- ✅ **Full TypeScript** coverage with no errors

## API Endpoints

- `GET /api/legacy` - List all legacy sources
- `GET /api/legacy/:id` - Get records from a source (with pagination and filtering)
- `GET /api/legacy/:id/summary` - Get summary statistics

## Documentation

- [QUICKSTART.md](./QUICKSTART.md) - Quick start guide
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Development guide
- [REUSE.md](./template/REUSE.md) - Template reuse guide
- [IMPLEMENTATION_STATUS.md](./IMPLEMENTATION_STATUS.md) - Implementation status
- [COMPLETION_SUMMARY.md](./COMPLETION_SUMMARY.md) - Completion summary

## License

See [LICENSE](./LICENSE) for details.
