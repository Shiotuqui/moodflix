---
name: pwa-offline
description: MoodFlix PWA rules - manifest fields, icons, service-worker caching strategy and cache versioning. Use when touching install or offline behaviour.
---
# PWA and offline

- Manifest `public/manifest.webmanifest`: name, short_name, start_url `/`, display `standalone`, theme/background `#0f0d0b`, icons 192, 512 and a 512 maskable.
- iOS head tags: `apple-touch-icon` 180, `apple-mobile-web-app-capable`, `apple-mobile-web-app-title`.
- `public/sw.js`: precache the shell; pages network-first with cached fallback; static assets cache-first; **skip** `/.netlify/functions/` and non-GET requests.
- Bump `CACHE = "moodflix-vN"` whenever a precached file changes; delete old caches on `activate`.
- Source: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps
