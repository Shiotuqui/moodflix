Source: https://docs.netlify.com/build/configure-builds/file-based-configuration/ · https://docs.netlify.com/build/functions/configuration/ · https://docs.netlify.com/environment-variables/overview/ · https://docs.netlify.com/site-deploys/deploy-previews/ · Retrieved 2026-12-14

# Netlify configuration

- `netlify.toml` `[build]`: `command`, `publish`, `functions`. Settings in the file override the UI.
- Functions are bundled with esbuild (`node_bundler = "esbuild"`), so relative imports (`./_lib/x.mjs`, `./_data/agents.mjs`) are included automatically. Folders whose name doesn't match a file inside them are not deployed as functions.
- Synchronous function limit: 60 s per the docs (not configurable); memory 1024 MB.
- Env vars: UI or CLI; scopes (builds, functions, runtime); "Contains secret values" hides them in the UI and logs. Changes need a new deploy.
- Deploy Previews build every pull request; turn off on the Free plan to save credits.
