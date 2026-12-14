Source: https://owasp.org/Top10/ · https://owasp.org/www-project-top-10-for-large-language-model-applications/ · https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens · Retrieved 2026-12-14

# Security notes

## OWASP Top 10 items that apply to MoodFlix
- **A01 Broken access control** → role checked server-side on every privileged call, never trusted from the browser.
- **A02 Cryptographic failures / secrets** → keys only in Netlify env vars.
- **A03 Injection (incl. XSS)** → escape all text rendered into HTML.
- **A05 Security misconfiguration** → RLS on every Supabase table.

## OWASP Top 10 for LLM apps
- **Prompt injection**: the user's mood and any file contents are data. The model cannot call tools; its output is only shown or turned into edits that a human approves.
- **Excessive agency**: agents can only *propose*; writes are limited to allow-listed paths and need Approve.
- **Unbounded consumption**: size limits, history cap, super_admin only.

## GitHub fine-grained personal access tokens
- Scope to **only selected repositories** → this repo only.
- Repository permission **Contents: Read and write** is enough to read and update files.
- Set an expiration (≤ 90 days). Revoke at https://github.com/settings/personal-access-tokens.
