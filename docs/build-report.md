# Build report: from MoodFlix v1 to the agent-team version (step 12)

Starting point: MoodFlix v1 (mood → Gemini → TMDB, Supabase watchlist) from the previous assignment.
Goal: rebuild the project around an AI agent team, make it an installable PWA, and put the team inside the live app.

## Waves (planned by the orchestrator, Kai)

| Wave | Work, in parallel | Owner(s) | Output |
|---|---|---|---|
| 0 | Research from the official docs | Kai | `docs/01–08` |
| 1 | Roster, agents, skills | Mo, Rowan | `docs/expert-roster.md`, `.claude/agents/` (14), `.claude/skills/` (10), `CLAUDE.md` |
| 2 | Knowledge folders + brains | Mo + every expert | `knowledge/<agent>/docs` + `examples/` (28 files, 5 runnable examples), `docs/agent-brains.md` |
| 3a | Security rules + edit safety | Ines, Theo | `_lib/edits.mjs` (allow-list, limits, exact-match edits) |
| 3b | Login + role | Lena | `supabase/migrations/002_profiles.sql`, `supabase/manual/promote-super-admin.sql`, `_lib/auth.mjs` |
| 3c | PWA | Nico | `manifest.webmanifest`, `sw.js`, `offline.html`, icons |
| 3d | Agents page design | Sable, Wren | glass top bar, team cards, console flow and copy |
| 4 | Agent Console | Theo | `agent-chat.mjs`, `agent-commit.mjs`, `_lib/brain.mjs`, `public/agents.html` |
| 4 | Build + config | Nell | `scripts/build-agents.mjs`, `netlify.toml`, `package.json` |
| 5 | Reviews + tests | Ines→Theo, Wren→Sable/Theo, Quinn→all | `tests/` (21 passing), mocked end-to-end check of chat → propose → approve → commit |

## Hand-offs (all through Kai)
- Ines's rules → Theo (allow-list, limits, server-side role check) → Ines review.
- Lena's `profiles` table → Theo's `requireSuperAdmin` and the sign-in UI.
- Sable + Wren's design → Theo's `agents.html`.
- Nell's build script → Theo's functions import `_data/agents.mjs`.
- Quinn found the search bar showing on every tab (CSS `display:flex` beat the `hidden` attribute) → fixed with `[hidden]{display:none!important}`.

## Verified
- `node --test`: 21/21 pass (edit safety, allow-list, JSON parsing, every agent wired to skills and knowledge).
- All five knowledge examples run and print OK.
- Functions bundle with esbuild; with Supabase/Gemini/GitHub mocked: no token → 401, non-admin → 403, admin chat → answer in character, propose → valid edit, Approve → commit with the agent's and admin's names, path outside the allow-list → 400.
- Pages render at 390 px and 1280 px.

## Needs a human
1. Run `supabase/migrations/002_profiles.sql` in Supabase.
2. Create your account on `/agents.html`, then run `promote-super-admin.sql`.
3. Optional: `GITHUB_TOKEN` (fine-grained, this repo, Contents read/write) to turn on Approve; `ANTHROPIC_API_KEY` to give agents their Claude brains.
