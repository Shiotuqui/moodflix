# MoodFlix

Tell the AI how you feel; get movies and series that fit, verified on TMDB, with where to stream them.
Installable on your phone (PWA). **Built and maintained by a team of 14 AI agents** that also live inside
the app, on the **Agents** page.

- **Gemini API** (free tier) reads the mood and picks titles.
- **TMDB API** verifies every pick (poster, year, rating, where to stream). Also powers Trending and Search.
- **Supabase** keeps each visitor's watchlist (no account needed) and handles the owner's login + `super_admin` role.
- **Netlify Functions** call every API server-side, so no secret key reaches the browser.
- **Agents page** (`/agents.html`): the team (name, role, brain, skills, knowledge), a chat with any agent, and
  change proposals that are committed to GitHub only after the owner clicks **Approve**.

## The agent team
| Where | What |
|---|---|
| `docs/` | Research from the official docs, decisions, roster, brains, build report |
| `.claude/agents/` | 14 Claude Code subagents (orchestrator Kai, meta agent Mo, architect Rowan, security Ines, …) |
| `.claude/skills/` | 10 shared playbooks |
| `knowledge/<agent>/` | `docs/` notes with sources + `examples/` that were run |
| `CLAUDE.md` | How the team works |

## Setup
1. **TMDB** – themoviedb.org → Settings → API → *API Read Access Token*.
2. **Supabase** – SQL Editor → run `supabase/schema.sql`, then `supabase/migrations/002_profiles.sql`.
   Copy the Project URL and anon key (Project Settings → API).
3. **Netlify** – Import from GitHub (build settings come from `netlify.toml`). Environment variables:

| Variable | Required | Value |
|---|---|---|
| `TMDB_TOKEN` | yes · secret | TMDB API Read Access Token |
| `GEMINI_API_KEY` | yes · secret | aistudio.google.com → Get API key |
| `SUPABASE_URL` | yes | Supabase project URL |
| `SUPABASE_ANON_KEY` | yes | Supabase anon public key |
| `GEMINI_MODEL` | no | defaults to `gemini-flash-lite-latest` |
| `GITHUB_TOKEN` | no · secret | fine-grained token, only this repo, Contents read/write — turns on **Approve** |
| `GITHUB_REPO` / `GITHUB_BRANCH` | no | default `Shiotuqui/moodflix` / `main` |
| `ANTHROPIC_API_KEY` | no · secret | gives agents their Claude brains (opus/sonnet/haiku); otherwise Gemini |

4. Deploys → Trigger deploy.
5. **Become the super admin**: open `/agents.html` → Create account → confirm the email → in Supabase SQL Editor run
   `supabase/manual/promote-super-admin.sql` with your email → reload.

## Develop
```
node scripts/build-agents.mjs   # compile the team for the Agents page
node --test                     # 21 unit tests, no keys needed
netlify dev                     # http://localhost:8888
```

## Install on a phone
iPhone: Safari → Share → **Add to Home Screen**. Android: Chrome → ⋮ → **Install app**.

This product uses the TMDB API but is not endorsed or certified by TMDB. Streaming data by JustWatch.
