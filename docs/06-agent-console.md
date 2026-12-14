# 06 · Agent Console (the Agents page inside the live app)

Sources: https://docs.claude.com/en/api/messages · https://ai.google.dev/api/generate-content ·
https://docs.github.com/en/rest/repos/contents#create-or-update-file-contents ·
https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens

## What it does
1. `/agents.html` lists every agent in `.claude/agents/` with its name, persona, model, skills and knowledge files.
   Anyone can see the team (that is the "show the agent team" part of the demo).
2. The super admin signs in (Supabase) and chats with any agent. The `agent-chat` function answers **as that
   agent**: its own instructions + its knowledge folder + its own brain.
3. **Propose a change**: the agent returns small find/replace edits to allowed files. The page shows a diff.
   Nothing changes until the admin clicks **Approve** → `agent-commit` commits to GitHub → Netlify redeploys.

## Brains
- If `ANTHROPIC_API_KEY` is set: opus → `claude-opus-5-5`, sonnet → `claude-sonnet-5-5`, haiku → `claude-haiku-5-5`.
- Otherwise every agent runs on Gemini (`GEMINI_MODEL`, default `gemini-flash-lite-latest`) so the console still works
  for free. The page shows which brain answered.

## Security rules (from the security engineer, in order)
1. **No secrets in the browser.** Gemini/Claude/GitHub keys only in Netlify env vars.
2. **Every agent function checks the Supabase access token and the `super_admin` role on every request**, server-side.
3. **Fine-grained GitHub token** limited to this one repo, `Contents: Read and write`, 90-day expiry.
4. **Allow-list of paths** an agent may change: `public/**`, `docs/**`, `knowledge/**`. Functions, `netlify.toml`,
   `.claude/`, `supabase/` are never writable from the console.
5. **Human in the loop**: commits happen only on Approve; each edit must match the file exactly once.
6. **Limits**: message ≤ 2,000 chars, last 10 turns of history, ≤ 5 edits per proposal.
7. **Kill switch**: remove `GITHUB_TOKEN` in Netlify → proposals still show, Approve is disabled.
