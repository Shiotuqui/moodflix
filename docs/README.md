# MoodFlix research (step 5 of the agent-team guide)

The research was done before any agent or code was written, from the official documentation of every
service MoodFlix depends on. It decides the architecture. Every note links to its source.

| File | Topic |
|---|---|
| [01-use-case.md](01-use-case.md) | The problem, who it is for, and how a "mood pick" should work |
| [02-tmdb-api.md](02-tmdb-api.md) | TMDB endpoints we use: search, trending, watch providers, images, attribution |
| [03-gemini-api.md](03-gemini-api.md) | Gemini `generateContent`, JSON output, free tier, prompt design |
| [04-pwa.md](04-pwa.md) | What makes MoodFlix installable on iPhone and Android |
| [05-netlify.md](05-netlify.md) | Static site + Functions, environment variables, time limits |
| [06-agent-console.md](06-agent-console.md) | The Agents page inside the live app, and how to make it safe |
| [07-supabase.md](07-supabase.md) | Watchlist table, Supabase Auth, profiles + super_admin role, RLS |
| [08-testing-accessibility.md](08-testing-accessibility.md) | How we test, and the accessibility bar |
| [decisions.md](decisions.md) | Architecture decision records (ADRs) |
| [expert-roster.md](expert-roster.md) | The team of agents and the skills they share (step 6) |
| [agent-brains.md](agent-brains.md) | Which model each agent uses and why (step 9) |
| [agent-interviews.md](agent-interviews.md) | What the experts said when we interviewed them (step 10) |
| [build-report.md](build-report.md) | How the orchestrator ran the build: waves, parallel work, hand-offs (step 12) |
