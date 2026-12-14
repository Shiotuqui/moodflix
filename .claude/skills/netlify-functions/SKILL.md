---
name: netlify-functions
description: How MoodFlix writes and configures Netlify Functions - syntax, env vars, included files, time limits. Use for any server-side code.
---
# Netlify Functions, the MoodFlix way

- File `netlify/functions/<name>.mjs`, URL `/.netlify/functions/<name>`.
- `export default async (req) => Response.json(data, { status })`. Check `req.method` first.
- Secrets only through `process.env`. Missing env var → return a clear 500/503 message, never crash silently.
- Generated data the function needs lives in `netlify/functions/_data/` and is **imported** (bundled), not read from disk.
- Time limit: docs say 60 s synchronous, older sites may see 10–30 s. Aim for < 10 s: short prompts, fast models, small edits.
- `netlify.toml`: build command `node scripts/build-agents.mjs`, `publish = "public"`, `functions = "netlify/functions"`.
- Source: https://docs.netlify.com/build/functions/overview/
