# 03 · Gemini API (the recommendation brain inside the app)

Source: https://ai.google.dev/gemini-api/docs · https://ai.google.dev/api/generate-content · https://ai.google.dev/gemini-api/docs/structured-output

## Access
- Free key from Google AI Studio (https://aistudio.google.com) → "Get API key". Free tier has per-minute and
  per-day limits (https://ai.google.dev/gemini-api/docs/rate-limits).
- Stored only in Netlify as `GEMINI_API_KEY`; sent as header `x-goog-api-key`.

## Call
`POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`
```json
{ "contents": [{ "role": "user", "parts": [{ "text": "..." }] }],
  "systemInstruction": { "parts": [{ "text": "..." }] },
  "generationConfig": { "responseMimeType": "application/json", "temperature": 0.9 } }
```
Answer text: `candidates[0].content.parts[*].text`.

## Model
`gemini-flash-lite-latest` (alias for the current Flash-Lite model): minimal thinking by default, so it answers in seconds. `gemini-flash-latest` now thinks by default and timed out the function. Override with
`GEMINI_MODEL`.

## Prompt design decisions
- Ask for **only a JSON array** and set `responseMimeType: application/json` (structured output).
- Still parse defensively (slice from first `[` to last `]`), because models can wrap JSON.
- Give the watchlist as a taste signal and an exclude list so "Recommend again" gives new titles.
- Treat the user's mood text as **data**: it is quoted inside the prompt; the agent never executes it.

## Why Gemini in the app and Claude for building
Claude Code (Opus 5.5) runs the agent team that **builds** the app. Inside the deployed app, the free Gemini
tier keeps running costs at $0 for a student project. The Agents page can use Claude instead when
`ANTHROPIC_API_KEY` is set (see 06-agent-console.md).
