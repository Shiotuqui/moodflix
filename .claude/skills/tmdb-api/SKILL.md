---
name: tmdb-api
description: How MoodFlix calls The Movie Database API - auth header, endpoints, fields kept, attribution. Use whenever code reads or verifies movie/series data.
---
# TMDB API, the MoodFlix way

- Base `https://api.themoviedb.org/3`, header `Authorization: Bearer ${process.env.TMDB_TOKEN}`, `accept: application/json`.
- Only from functions (`tmdb.mjs`, `recommend.mjs`), never from the browser.
- Endpoints: `/search/movie`, `/search/tv`, `/search/multi`, `/trending/all/week`, `/{movie|tv}/{id}/watch/providers` (use `results.US.flatrate`).
- Normalise every result to `{ id, type, title, year, overview, rating, poster }` (`pick()` in `tmdb.mjs`).
- Drop `media_type === "person"`. Posters: `https://image.tmdb.org/t/p/w342{poster_path}`.
- Footer must keep: "This product uses the TMDB API but is not endorsed or certified by TMDB." Provider data is from JustWatch.
- Source: https://developer.themoviedb.org/docs
