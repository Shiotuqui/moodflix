Source: https://nodejs.org/api/test.html · https://playwright.dev/docs/writing-tests · https://playwright.dev/docs/emulation · Retrieved 2026-12-14

# Testing tools

## Node test runner (built in, Node 18+)
- `import { test } from "node:test"; import assert from "node:assert/strict";`
- Run all: `node --test` (exit code 1 on failure, perfect for a release gate).

## Playwright (browser checks)
- `await page.goto(url)`, `await expect(page.getByRole("button", { name: "Recommend for my mood" })).toBeVisible()`.
- Phone layout: `test.use({ ...devices["iPhone 13"] })` or `viewport: { width: 390, height: 844 }`.
- Offline: `await context.setOffline(true)` then reload to test the service worker fallback.
- Mock network: `await page.route("**/.netlify/functions/agent-commit", r => r.fulfill({ json: { ok: true, commits: [] } }))`.
