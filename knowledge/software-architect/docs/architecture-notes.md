Source: https://docs.netlify.com/build/functions/overview/ · https://supabase.com/docs/guides/getting-started/architecture · Retrieved 2026-12-14

# Architecture notes

- Netlify serves `public/` from its CDN; functions run on demand in one region (default US East, Ohio).
- Functions are stateless: anything that must persist goes to Supabase (Postgres) or GitHub (code).
- Supabase exposes Postgres over a REST API (PostgREST) secured by row level security, plus Auth (GoTrue).
  The browser can talk to Supabase directly with the anon key because RLS decides what each request may see.

## Top risks (and the fix)
1. **Strangers using the agents / spending AI credits** → super_admin check on every function call; Gemini free tier by default.
2. **An agent breaking the live site** → small find/replace edits, allow-listed paths, human Approve, git history to revert.
3. **Function time limits** → short prompts, fast model, ≤ 60 KB of file context.
4. **Hallucinated titles** → every AI pick verified on TMDB (ADR-3).
