# MoodFlix

AI agent that recommends movies and TV series for your mood.

- **Google Gemini API** (free tier) reads the mood and picks titles (agent).
- **TMDB API** grounds every pick in real data: poster, year, rating, and where to stream it. Also powers Trending and Search.
- **Supabase** stores each visitor's watchlist (add, mark watched, remove); the watchlist feeds back into the agent as a taste signal.
- **Netlify Functions** call the APIs server-side so no secret key ever reaches the browser.

## Setup

1. **TMDB key** – free account at themoviedb.org → Settings → API → copy the *API Read Access Token*.
2. **Supabase** – new project → SQL Editor → run `supabase/schema.sql`. Copy the Project URL and the anon public key (Project Settings → API).
3. **GitHub** – push this folder to a new repo.
4. **Netlify** – Add new site → Import from GitHub → pick the repo (build settings come from `netlify.toml`).
   Site configuration → Environment variables → add:

| Variable | Value |
|---|---|
| `TMDB_TOKEN` | TMDB API Read Access Token |
| `GEMINI_API_KEY` | Free key from aistudio.google.com → Get API key |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_ANON_KEY` | Supabase anon public key |
| `GEMINI_MODEL` *(optional)* | defaults to `gemini-flash-latest` |

5. Deploys → Trigger deploy. Submit the site URL.

This product uses the TMDB API but is not endorsed or certified by TMDB.
