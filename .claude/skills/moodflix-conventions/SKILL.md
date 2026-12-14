---
name: moodflix-conventions
description: MoodFlix repo layout, commit style and working rules shared by every agent. Use at the start of any task in this repo.
---
# MoodFlix conventions

## Layout
- `public/` static site (index.html, agents.html, manifest, sw.js, icons) · `netlify/functions/` serverless code
- `netlify/functions/_lib/` shared helpers · `netlify/functions/_data/` generated at build (do not hand-edit)
- `supabase/` SQL · `scripts/` build scripts · `tests/` Node tests · `docs/` research and decisions
- `.claude/agents/` the team · `.claude/skills/` shared playbooks · `knowledge/<agent>/` each agent's expertise

## Rules
1. Read your `knowledge/<agent>/` folder before answering; prefer it over memory.
2. Plain HTML/CSS/JS in `public/` (no framework, no build step for the front end).
3. Functions use the modern syntax `export default async (req) => Response.json(...)`.
4. Commits: imperative, prefixed with the area — `feat(agents): …`, `fix(tmdb): …`, `docs: …`.
5. After changing `.claude/agents` or `knowledge/`, run `node scripts/build-agents.mjs`.
6. Run `node --test` before handing work back.
