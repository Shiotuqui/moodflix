// AI agent: Claude reads the user's mood + taste, picks titles,
// then each pick is verified against the TMDB API (poster, year, rating).
// Keys live in Netlify env vars: ANTHROPIC_API_KEY, TMDB_TOKEN.

const TMDB = "https://api.themoviedb.org/3";

async function findOnTmdb(title, type) {
  const url = new URL(`${TMDB}/search/${type === "tv" ? "tv" : "movie"}`);
  url.searchParams.set("query", title);
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}`, accept: "application/json" },
  });
  if (!res.ok) return null;
  const r = (await res.json()).results?.[0];
  if (!r) return null;
  return {
    id: r.id,
    type: type === "tv" ? "tv" : "movie",
    title: r.title || r.name,
    year: (r.release_date || r.first_air_date || "").slice(0, 4),
    overview: r.overview,
    rating: r.vote_average ? Math.round(r.vote_average * 10) / 10 : null,
    poster: r.poster_path,
  };
}

export default async (req) => {
  if (req.method !== "POST") return Response.json({ error: "POST only" }, { status: 405 });
  const { mood = "", format = "both", liked = [], exclude = [] } = await req.json();

  const prompt = `You are MoodFlix, a movie and TV recommendation agent.
The user's mood / what they want right now: "${mood}"
Format wanted: ${format === "both" ? "movies or TV series" : format === "tv" ? "TV series only" : "movies only"}
Titles already on their watchlist (use as taste signal, do not repeat): ${liked.join("; ") || "none"}
Do not recommend: ${exclude.join("; ") || "nothing"}

Recommend exactly 6 real, well-known titles that fit. Reply with ONLY a JSON array, no prose:
[{"title": "...", "type": "movie" | "tv", "why": "one short sentence tied to their mood"}]`;

  const ai = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.CLAUDE_MODEL || "claude-sonnet-5-5",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!ai.ok) return Response.json({ error: `Claude API ${ai.status}` }, { status: 502 });

  const text = (await ai.json()).content?.[0]?.text || "[]";
  let picks;
  try {
    picks = JSON.parse(text.slice(text.indexOf("["), text.lastIndexOf("]") + 1));
  } catch {
    return Response.json({ error: "Could not read AI answer" }, { status: 502 });
  }

  // Tool step: ground every AI pick in real TMDB data; drop anything not found.
  const results = await Promise.all(
    picks.map(async (p) => {
      const found = await findOnTmdb(p.title, p.type);
      return found ? { ...found, why: p.why } : null;
    })
  );
  return Response.json(results.filter(Boolean));
};
