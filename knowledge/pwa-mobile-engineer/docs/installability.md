Source: https://web.dev/articles/install-criteria · https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable · https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html · Retrieved 2026-12-14

# Installability

## Chrome / Android
- HTTPS, a manifest with `name` or `short_name`, `icons` incl. 192 px and 512 px, `start_url`, `display` of `standalone`/`fullscreen`/`minimal-ui`.
- Then Chrome offers "Install app" (menu) and can fire `beforeinstallprompt`.

## Safari / iPhone
- No automatic prompt. Share → **Add to Home Screen**.
- `apple-touch-icon` (180×180) for the home-screen icon; `apple-mobile-web-app-capable` + `apple-mobile-web-app-status-bar-style` for full-screen look.
- Since iOS 16.4 home-screen web apps can use the manifest and service workers.

## Service worker lifecycle
`install` (precache) → `activate` (clean old caches, `clients.claim()`) → `fetch` (serve).
