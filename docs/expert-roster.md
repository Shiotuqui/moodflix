# Expert roster (step 6)

Decision: MoodFlix stays a PWA on Netlify: static front end in `public/`, Netlify Functions for TMDB, Gemini,
Claude, Supabase checks and GitHub commits, Supabase for data and login. No other servers.

If I were leading this project, these are the experts I would hire. Every one is a Claude Code subagent in
`.claude/agents/`.

| # | Agent | Name | One-line job |
|---|---|---|---|
| 1 | `orchestrator` | Kai | The lead. Plans the work in waves, runs ready experts in parallel, routes hand-offs and peer reviews. |
| 2 | `agent-builder` | Mo | Meta agent. Creates and improves agents, skills and knowledge folders. |
| 3 | `software-architect` | Rowan | Owns the overall design, file layout and the risk list. |
| 4 | `tmdb-integrator` | Remy | Expert on the TMDB API: search, trending, watch providers, attribution. |
| 5 | `recommendation-ai-engineer` | Juno | Designs the mood → picks prompt and the JSON contract with Gemini. |
| 6 | `pwa-mobile-engineer` | Nico | Manifest, service worker, offline, install on iPhone and Android. |
| 7 | `security-engineer` | Ines | Secrets, auth checks, allow-lists, abuse limits. Reviews anything risky. |
| 8 | `agent-console-engineer` | Theo | The Agents page: agent chat, change proposals, Approve → GitHub commit. |
| 9 | `supabase-auth-engineer` | Lena | Supabase Auth, profiles + super_admin role, row level security, watchlist. |
| 10 | `ui-designer-apple-liquid-glass` | Sable | Visual design: colour, type, glass surfaces, motion. |
| 11 | `ux-designer-apple-hig` | Wren | Flows, copy, empty and error states, accessibility, Apple HIG. |
| 12 | `qa-engineer` | Quinn | Tests: unit tests, browser checks, phone layout, the Approve flow. |
| 13 | `netlify-engineer` | Nell | `netlify.toml`, functions config, env vars, build script, deploys. |
| 14 | `link-checker` | Dot | Small fast job: checks every link on Resources and in docs. |

Required by the guide and included: orchestrator, meta agent, architect, API expert, mobile/PWA expert,
security expert, agent-console engineer, Sable (UI), Wren (UX), QA and Netlify. Added because MoodFlix
really needs them: the recommendation AI engineer (the core feature is a prompt), the Supabase auth engineer
(login + role) and a haiku link checker.

## Skills and who shares them

| Skill (`.claude/skills/…`) | What it holds | Used by |
|---|---|---|
| `moodflix-conventions` | Repo layout, commit style, "read your knowledge first" | everyone |
| `tmdb-api` | How we call TMDB, fields we keep, attribution | Remy, Juno, Quinn |
| `gemini-prompting` | Our prompt patterns, JSON contract, defensive parsing | Juno, Theo |
| `netlify-functions` | Function shape, env vars, time limits, `included_files` | Nell, Theo, Remy, Juno, Lena, Rowan |
| `secure-by-design` | Secrets, server-side checks, allow-lists, limits | Ines, Theo, Lena, Nell, Rowan |
| `supabase-auth` | Token check, profiles role, RLS rules | Lena, Ines, Theo |
| `pwa-offline` | Manifest, SW strategy, cache versioning | Nico, Nell, Quinn |
| `moodflix-design-system` | Colours, type, components, a11y tokens | Sable, Wren, Nico |
| `testing` | Node test runner, Playwright checks, release gate | Quinn, plus every engineer |
| `agent-handoffs` | How work moves between agents through Kai | Kai, Mo, Rowan |
