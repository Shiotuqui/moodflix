# 04 · Progressive Web App: install MoodFlix on a phone

Sources: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps · https://web.dev/articles/install-criteria · https://developer.mozilla.org/en-US/docs/Web/Manifest

## Installable checklist
- Served over **HTTPS** (Netlify does this).
- A **web app manifest** linked with `<link rel="manifest">`: `name`, `short_name`, `start_url`, `display: standalone`,
  `theme_color`, `background_color`, icons **192×192** and **512×512** (plus a `maskable` one for Android).
- A **service worker** registered from the page (Chrome uses it for offline and install).
- iPhone (Safari): there is **no install prompt**. Users tap Share → **Add to Home Screen**. Safari uses
  `<link rel="apple-touch-icon">` (180×180) and `apple-mobile-web-app-*` meta tags.
- Android (Chrome): shows **Install app** in the ⋮ menu once the criteria above are met.

## Offline strategy
- Cache the app shell (HTML, manifest, icons) on install.
- Navigation: network first, fall back to the cached page → the app opens offline and says it is offline.
- **Never cache** `/.netlify/functions/*` (fresh data, and the agent endpoints carry auth tokens).

## When would we need a native wrapper (Capacitor)?
Only for App Store / Play Store listing or native-only APIs. MoodFlix needs neither: a PWA is enough.

## Most common mistake
Changing files but not the service-worker cache name, so phones keep the old version. We version the cache
(`moodflix-v2`) and delete old caches on `activate`.
