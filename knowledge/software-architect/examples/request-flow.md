# Worked example: one mood recommendation, end to end

1. Browser `POST /.netlify/functions/recommend` `{ mood: "cozy date night", format: "both", liked: [...], exclude: [...] }`
2. `recommend.mjs` builds the prompt → Gemini `generateContent` (JSON mode) → 6 `{title, type, why}`
3. 6 parallel `GET /search/movie|tv?query=<title>` on TMDB → keep the first match, drop misses
4. Response: up to 6 `{ id, type, title, year, overview, rating, poster, why }` → cards render
5. "+ Watchlist" → browser inserts into Supabase `watchlist` with its `device_id`
Total: 1 AI call + ≤ 6 TMDB calls, typically 3–6 s.
