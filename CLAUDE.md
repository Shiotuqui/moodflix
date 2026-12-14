# MoodFlix · team instructions

MoodFlix is a PWA on Netlify that recommends movies and series for your mood (Gemini picks, TMDB verifies,
Supabase keeps the watchlist). It is built and maintained by a team of AI agents.

## The team
14 agents live in `.claude/agents/` (roster and skills: `docs/expert-roster.md`; brains: `docs/agent-brains.md`).
Shared playbooks are in `.claude/skills/`. Each agent's expertise is in `knowledge/<agent>/docs` and `examples/`.

## How we work
- Talk to **@agent-orchestrator (Kai)** for anything multi-step. Kai plans waves and runs independent experts
  **in parallel**, only waiting when one expert needs another's output.
- Agents hand work to each other **through the orchestrator**, never directly (skill `agent-handoffs`).
- Ines (security) reviews anything touching secrets, auth, the Agents console or commits. Quinn (QA) gates every release.
- Every agent reads its knowledge folder before answering and prefers it over memory.

## Commands
- `node scripts/build-agents.mjs` — compile the team for the Agents page (also runs on every Netlify deploy)
- `node --test` — unit tests (no keys needed)
- `netlify dev` — run locally at http://localhost:8888

## Never
- Put a key or token in code, prompts, docs or chat. Keys live only in Netlify env vars.
- Let the console write outside `public/`, `docs/`, `knowledge/`.
