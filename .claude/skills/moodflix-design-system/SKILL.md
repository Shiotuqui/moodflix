---
name: moodflix-design-system
description: MoodFlix visual and interaction tokens - colours, type, components, accessibility. Use for any UI change.
---
# MoodFlix design system

| Token | Value |
|---|---|
| `--bg` | `#0f0d0b` (movie-night black) |
| `--panel` | `#1a1714` |
| `--line` | `#2c2723` |
| `--text` / `--muted` | `#f3ece2` / `#a59a8c` |
| `--accent` / `--accent-ink` | `#e8a33d` / `#1a1209` |

- Type: Fraunces 600/800 for headings, Inter 400–600 for everything else.
- Components: pill buttons/chips, poster cards (2:3), amber left border for "why" text, tabs with amber underline.
- Glass (translucent `--panel` + `backdrop-filter: blur`) only for sticky header and the chat composer.
- A11y: AA contrast, visible focus ring in amber, `aria-live` regions, tap targets ≥ 44 px on mobile.
