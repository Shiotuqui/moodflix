---
name: testing
description: How MoodFlix is tested - Node's built-in test runner for logic, Playwright-style browser checks, and the release gate. Use before handing any work back.
---
# Testing

- Unit tests: `tests/*.test.mjs`, run `node --test`. No network, no keys: mock `fetch` if needed.
- Put testable logic in `netlify/functions/_lib/` as pure functions (parse agent file, apply edits, path allow-list, parse model JSON).
- Browser checks: `netlify dev` → open http://localhost:8888 at 390×844 and 1280×800; check console has no errors.
- Release gate: see `.claude/agents/qa-engineer.md`.
- Sources: https://nodejs.org/api/test.html · https://playwright.dev/docs/intro
