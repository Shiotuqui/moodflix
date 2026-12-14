# 05 · Netlify

Sources: https://docs.netlify.com/build/functions/overview/ · https://docs.netlify.com/build/functions/configuration/ · https://docs.netlify.com/environment-variables/overview/ · https://docs.netlify.com/build/configure-builds/file-based-configuration/

## Shape
- `public/` is published as a static site.
- `netlify/functions/*.mjs` are serverless functions (modern syntax: `export default async (req) => Response`).
  They are reached at `/.netlify/functions/<name>`.
- `netlify.toml` sets `publish`, `functions`, the build command and `included_files`.

## Environment variables
Set in **Project configuration → Environment variables**. Mark secrets as **Contains secret values**.
Read in functions with `process.env.NAME`. A redeploy is needed after changing them.

## Time limit (shapes the design)
The official docs list a **60-second synchronous execution limit** (not configurable). Some older sites still
report 10–30 seconds. Design rule: every agent call must answer in well under 10 seconds where possible:
small prompts, a fast model, and agents propose **small find-and-replace edits**, never whole files.

## Build
`node scripts/build-agents.mjs` runs on every deploy. It reads `.claude/agents/*.md` and `knowledge/` and
writes `public/agents.json` (public team list) and `netlify/functions/_data/agents.json` (full prompts +
knowledge for the agent-chat function). So the Agents page is always in sync with the repo.

## Free plan
Password-protecting a whole site needs a paid plan, so the Agents page is protected with **Supabase login and a
super_admin role** instead (see 06 and 07).
