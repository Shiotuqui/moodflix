Source: https://developer.themoviedb.org/reference/search-movie · https://developer.themoviedb.org/reference/trending-all · https://developer.themoviedb.org/reference/movie-watch-providers · https://developer.themoviedb.org/docs/image-basics · Retrieved 2026-12-14

# TMDB endpoints MoodFlix uses

| Endpoint | Key params | Result fields we read |
|---|---|---|
| `GET /3/search/movie` | `query` | `results[].id, title, release_date, overview, vote_average, poster_path` |
| `GET /3/search/tv` | `query` | same, but `name`, `first_air_date` |
| `GET /3/search/multi` | `query` | mixed; `media_type` is `movie`, `tv` or `person` |
| `GET /3/trending/all/week` | – | mixed list with `media_type` |
| `GET /3/{movie|tv}/{id}/watch/providers` | – | `results.<COUNTRY>.flatrate[]` (`provider_name`, `logo_path`), `results.<COUNTRY>.link` |

- Auth: `Authorization: Bearer <API Read Access Token>`.
- Images: `https://image.tmdb.org/t/p/{size}{file_path}`, sizes include `w185`, `w342`, `w500`, `original`.
- Watch providers are powered by JustWatch; TMDB requires attribution to JustWatch when displayed.
- Terms: attribution line + TMDB logo guidance at https://www.themoviedb.org/api-terms-of-use.
