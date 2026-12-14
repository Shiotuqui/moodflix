# Architecture decision records

| # | Decision | Why | Owner |
|---|---|---|---|
| ADR-1 | Stay a PWA on Netlify (static `public/` + Functions), no other servers | Free, already deployed, installable on phones | Rowan |
| ADR-2 | Gemini (free tier) is the in-app recommendation brain; Claude Code builds the app | $0 running cost for a student project | Juno, Rowan |
| ADR-3 | Every AI pick is verified on TMDB; unverified picks are dropped | No hallucinated titles | Remy, Juno |
| ADR-4 | Watchlist stays anonymous (device id); only the Agents console needs login | Visitors should not need an account | Lena, Wren |
| ADR-5 | Agents console protected by Supabase login + `super_admin` role, checked server-side on every call | Netlify site passwords need a paid plan | Ines, Lena |
| ADR-6 | Agents propose small find/replace edits, not whole files; ≤ 5 edits; allow-listed paths only | Fits function time limits, easy to review as a diff, limits blast radius | Theo, Ines |
| ADR-7 | Approve commits straight to `main` with a fine-grained token; Netlify redeploys | Simple demo loop; token scoped to one repo | Theo, Nell |
| ADR-8 | Agent roster/knowledge are compiled at build time by `scripts/build-agents.mjs` | Agents page always matches `.claude/agents` | Nell, Mo |
| ADR-9 | Stay on Netlify Free; no Deploy Previews | Saves build minutes/credits | Nell |
| ADR-10 | Network-first service worker, functions never cached | Fresh picks; tokens never stored in cache | Nico, Ines |
