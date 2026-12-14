Source: https://docs.claude.com/en/api/messages · https://docs.claude.com/en/docs/about-claude/models/overview · https://docs.github.com/en/rest/repos/contents · Retrieved 2026-12-14

# Claude Messages API and GitHub Contents API

## Claude
`POST https://api.anthropic.com/v1/messages`
Headers: `x-api-key`, `anthropic-version: 2023-06-01`, `content-type: application/json`
Body: `{ model, max_tokens, system, messages: [{ role: "user"|"assistant", content }] }`
Answer: `content[]` blocks; text blocks have `type: "text"`.
Models used: `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`.

## GitHub Contents API
- Read: `GET /repos/{owner}/{repo}/contents/{path}?ref=main` → `{ content (base64), sha }`.
  With `Accept: application/vnd.github.raw+json` the raw file is returned instead.
- Write: `PUT /repos/{owner}/{repo}/contents/{path}` with `{ message, content (base64), sha, branch }`.
  The `sha` of the current file is required; a stale sha returns **409** (someone changed it), so we re-read right before writing.
- Headers: `Authorization: Bearer <token>`, `X-GitHub-Api-Version: 2022-11-28`.
- A push to `main` triggers Netlify's continuous deployment.
