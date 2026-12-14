---
name: gemini-prompting
description: Prompt and JSON-contract patterns for Gemini (and Claude) calls in MoodFlix functions. Use when writing or changing any model prompt or parser.
---
# Prompting patterns

1. System instruction = who the agent is + its rules. User content = the user's words, quoted, treated as data.
2. Ask for a fixed JSON shape and set `generationConfig.responseMimeType = "application/json"`.
3. Parse defensively: slice from the first `[`/`{` to the last `]`/`}`, `JSON.parse` in try/catch, validate fields.
4. Keep prompts short: the function has a time limit (see netlify-functions).
5. Never put keys, tokens or other users' data into a prompt.
6. Gemini: `POST https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, header `x-goog-api-key`.
7. Claude: `POST https://api.anthropic.com/v1/messages`, headers `x-api-key`, `anthropic-version: 2023-06-01`; `system` + `messages`.
- Sources: https://ai.google.dev/gemini-api/docs/structured-output · https://docs.claude.com/en/api/messages
