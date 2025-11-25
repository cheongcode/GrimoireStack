---
inclusion: always
---

# GrimoireStack – Product Overview

GrimoireStack is a Kiro-native application skeleton for resurrecting “dead” or legacy systems.

## Product vision

GrimoireStack lets developers point at messy, legacy-style data sources (CSV logs, fixed-width dumps, XML/RSS feeds, JSON exports) and quickly wrap them in a consistent modern stack:
- Typed backend API
- Opinionated React frontend
- Optional AI helper flows

The same skeleton powers multiple “undead” demo apps:
- Haunted Mainframe Monitor
- Zombie CMS Revival

These demonstrate how teams could onboard their own legacy systems onto GrimoireStack.

## Target users

- Indie devs and small teams experimenting with legacy modernization.
- Startup / hackathon teams needing a structured AI-powered template.
- Engineers evaluating Kiro as a spec-driven, MCP-extended dev workflow.

## Key features

- Reusable template in `/template` for building “wrapped legacy system” apps.
- Adapters for reading different legacy data shapes from `/template/configs` and `/template/data`.
- Shared UI components for dashboards, tables, and spooky visualisations.
- Two concrete apps under `/apps` proving reusability:
  - Haunted Mainframe Monitor (fake mainframe logs).
  - Zombie CMS Revival (blog export → headless CMS + spooky blog).

## Business / value framing

If taken beyond Kiroween, GrimoireStack could evolve into:
- A starter kit for a “legacy modernization as a service” offering.
- A consulting accelerant: bring the template into a client repo and attach adapters for their real legacy systems.
- A demo of how Kiro + specs + hooks + MCP create production-ready workflows faster than ad-hoc coding.
