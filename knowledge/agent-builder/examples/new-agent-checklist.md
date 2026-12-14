# Worked example: adding the supabase-auth-engineer (Lena)

1. `.claude/agents/supabase-auth-engineer.md` with `model: sonnet`, `skills: [moodflix-conventions, supabase-auth, secure-by-design, netlify-functions]`, a **Name/Personality** block and "Before you answer".
2. `.claude/skills/supabase-auth/SKILL.md` (shared with Ines and Theo).
3. `knowledge/supabase-auth-engineer/docs/*.md` (each starts with `Source:`) and `examples/profiles.sql`.
4. Row added to `docs/expert-roster.md` and `docs/agent-brains.md`.
5. `node scripts/build-agents.mjs` → the Agents page shows Lena.
6. `node --test` → `tests/agents.test.mjs` checks the file, skills and knowledge folders exist.
