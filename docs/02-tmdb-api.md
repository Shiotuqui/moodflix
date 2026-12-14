# 02 · TMDB API (The Movie Database)

Source: https://developer.themoviedb.org/docs/getting-started · https://developer.themoviedb.org/reference/intro/getting-started

## Access
- Free for non-commercial use. Create an account → Settings → API → **API Read Access Token** (v4 bearer).
- Send it as `Authorization: Bearer <token>` on v3 endpoints (`https://api.themoviedb.org/3`).
- The token is a secret for us: it lives only in the Netlify env var `TMDB_TOKEN`; the browser calls our
  `tmdb` function, never TMDB directly.

## Endpoints MoodFlix uses
| Need | Endpoint | Docs |
|---|---|---|
| Verify an AI pick | `GET /search/movie?query=` or `/search/tv?query=` | https://developer.themoviedb.org/reference/search-movie |
| Search box | `GET /search/multi?query=` (drop `media_type=person`) | https://developer.themoviedb.org/reference/search-multi |
| Trending tab | `GET /trending/all/week` | https://developer.themoviedb.org/reference/trending-all |
| Where to watch | `GET /movie/{id}/watch/providers`, `/tv/{id}/watch/providers` → `results.US.flatrate` | https://developer.themoviedb.org/reference/movie-watch-providers |

## Fields we keep
`id`, `title`/`name`, `release_date`/`first_air_date` (year), `overview`, `vote_average` (rounded to 1 decimal),
`poster_path` (image base `https://image.tmdb.org/t/p/w342`).

## Rules
- **Attribution is required**: "This product uses the TMDB API but is not endorsed or certified by TMDB."
  (https://www.themoviedb.org/api-terms-of-use) — it is in the footer.
- Watch-provider data comes from **JustWatch**; TMDB asks apps to credit JustWatch when showing it.
- Rate limits: TMDB currently allows roughly 40–50 requests/second per IP; we make at most 7 per recommendation.
