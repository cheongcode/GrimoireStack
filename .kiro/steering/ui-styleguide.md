---
inclusion: fileMatch
fileMatchPattern: "frontend/**/*.{tsx,ts,jsx,js}"
---

# UI Styleguide – GrimoireStack

## Visual theme

- Theme: dark, slight CRT / occult vibes, but readable and accessible.
- Colors:
  - Background: near-black.
  - Primary accent: eerie green.
  - Secondary accent: purple or magenta.
- Typography:
  - Sans-serif for body text.
  - Occasional “display” font for headings (titles like spell names).

## Layout patterns

- Reusable “Shell” layout:
  - Sidebar with navigation for sources / views.
  - Main panel with cards and charts.
- Reuse common components for:
  - Tables.
  - Metric cards.
  - Status badges (e.g. “HAUNTED”, “STABLE”, “ZOMBIE”).

## Spooky but usable

When generating UI:

- Avoid overusing animations; subtle flicker / glow only.
- Keep copy short and thematic (“jobs in limbo”, “rotting posts”) but still understandable.
- Use icons and color to reinforce state (errors, stale data, anomalies).
