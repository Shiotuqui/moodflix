Source: https://ai.google.dev/gemini-api/docs/structured-output · https://ai.google.dev/api/generate-content · https://ai.google.dev/gemini-api/docs/prompting-strategies · Retrieved 2026-12-14

# Gemini structured output

- `generationConfig.responseMimeType: "application/json"` makes the model return JSON text.
- A `responseSchema` can also be given to force a shape; MoodFlix keeps the schema in the prompt and validates in code (simpler, works across models).
- `systemInstruction` holds stable rules; user content holds the request.
- `temperature` ~0.9 gives variety for recommendations; ~0.3–0.5 for agents proposing code.
- Answer: `candidates[0].content.parts[].text`. Errors: 429 = rate limit (free tier), 400 = bad request, 403 = bad key.

## Prompting strategies that matter here
- Give the format and an example of it.
- Put constraints as short, explicit rules ("exactly 6", "real, well-known titles").
- Include context the model can't know (the watchlist, what to exclude).
