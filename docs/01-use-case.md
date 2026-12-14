# 01 · Use case: "what should I watch tonight?"

## The pain
People spend a long time choosing what to watch. Nielsen's streaming reports have repeatedly found that the
average US viewer spends around 10 minutes browsing before picking something, and many give up.
Sources: Nielsen, *State of Play* reports (https://www.nielsen.com/insights/) — figures vary by year, so the
pitch quotes them as "around 10 minutes", not as an exact number.

The catalogs are organised by **genre** and by **what the platform wants to promote**, but people decide by
**mood**: "rough week, I want something light", "date night", "I want to cry".

## The person
**Ana, 24, grad student.** Finishes a long day, has Netflix and Max, opens both apps, scrolls for 15 minutes,
ends up rewatching *The Office*. She does not want a genre list; she wants to say how she feels and get
six good options with a reason each and where they stream.

## What MoodFlix does
1. You type your mood in plain words (or tap a chip).
2. The recommendation agent (Gemini) picks six real titles that fit, with one sentence each on *why*.
3. Every pick is **grounded** against TMDB: if TMDB cannot find it, it is dropped (no hallucinated movies).
4. "Where to watch" shows the US streaming services for that title (TMDB watch providers, from JustWatch).
5. The watchlist (Supabase) becomes a taste signal for the next recommendation.

## Scoring a "good pick" (what the agent is told)
- Fits the stated mood first, format second (movie / series / both).
- Real, well-known titles only, so TMDB can verify them.
- Never repeats something already on the watchlist or shown in the last batch.
- One short reason tied to the user's words.

## Who pays (business model, for the pitch)
- **Free**: 5 mood picks a day, watchlist.
- **Plus ($2.99/month)**: unlimited picks, "watch party" mode for couples/groups, alerts when a watchlist title
  arrives on your services.
- **Affiliate**: streaming-service sign-up links (TMDB/JustWatch deep links) — referral revenue.
