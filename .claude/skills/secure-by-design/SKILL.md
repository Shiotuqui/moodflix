---
name: secure-by-design
description: MoodFlix security rules - secrets, server-side auth checks, allow-lists, input limits, human approval. Use for anything touching keys, login, the Agents console or code changes.
---
# Secure by design

1. Secrets live only in Netlify env vars. Never in `public/`, the repo, prompts or logs.
2. Every privileged function calls `requireSuperAdmin(req)` from `_lib/auth.mjs` first. No exceptions.
3. Writable paths for agents: `public/`, `docs/`, `knowledge/`. Everything else is refused (`_lib/edits.mjs`).
4. A commit needs: super_admin + Approve click + every edit's `find` text matching the file exactly once.
5. Limits: message ≤ 2,000 chars, ≤ 10 history turns, ≤ 5 edits, ≤ 20,000 chars per replacement.
6. Escape everything rendered into HTML (`esc()`); never use `innerHTML` with model output without escaping.
7. Fine-grained GitHub token: one repo, Contents read/write, expiry ≤ 90 days.
- Sources: https://owasp.org/www-project-top-ten/ · https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
