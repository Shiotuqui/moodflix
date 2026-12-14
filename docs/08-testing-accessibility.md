# 08 · Testing and accessibility

Sources: https://playwright.dev/docs/intro · https://nodejs.org/api/test.html · https://www.w3.org/WAI/WCAG22/quickref/

## Tests in this repo
- `tests/*.test.mjs` run with Node's built-in test runner: `node --test`.
- They cover the pure logic the agents depend on: parsing agent files, applying find/replace edits, the path
  allow-list, and the AI-answer JSON parser. These run without any API keys.
- Browser checks (Playwright) are done by the QA agent against `netlify dev` before release.

## Accessibility bar (WCAG 2.2 AA)
- Text contrast ≥ 4.5:1 (amber `#e8a33d` on `#0f0d0b` ≈ 9:1).
- Every button has a text label; images of posters use empty `alt` because the title is next to them.
- Focus is visible; the chat log is an `aria-live="polite"` region.
- Tap targets ≥ 24×24 px; layout works at 320 px wide.
