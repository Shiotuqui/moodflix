// Proxy for The Movie Database (TMDB) API.
// The API token stays on the server (Netlify env var TMDB_TOKEN) and never reaches the browser.

const TMDB = "https://api.themoviedb.org/3";

async function tmdb(path, params = {}) {
  const url = new URL(TMDB + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}`, accept: "application/json" },
  });
  if (!res.ok) throw new Error(`TMDB ${res.status}`);
  return res.json();
}

const pick = (r) => ({
  id: r.id,
  type: r.media_type || (r.title ? "movie" : "tv"),
  title: r.title || r.name,
  year: (r.release_date || r.first_air_date || "").slice(0, 4),
  overview: r.overview,
  rating: r.vote_average ? Math.round(r.vote_average * 10) / 10 : null,
  poster: r.poster_path,
});

export default async (req) => {
  const q = new URL(req.url).searchParams;
  const action = q.get("action");
  try {
    let data;
    if (action === "trending") {
      const r = await tmdb("/trending/all/week");
      data = r.results.filter((x) => x.media_type !== "person").map(pick);
    } else if (action === "search") {
      const r = await tmdb("/search/multi", { query: q.get("query") || "" });
      data = r.results.filter((x) => x.media_type !== "person").map(pick);
    } else if (action === "providers") {
      const type = q.get("type") === "tv" ? "tv" : "movie";
      const r = await tmdb(`/${type}/${Number(q.get("id"))}/watch/providers`);
      const us = r.results?.US || {};
      data = {
        link: us.link || null,
        stream: (us.flatrate || []).map((p) => ({ name: p.provider_name, logo: p.logo_path })),
      };
    } else {
      return Response.json({ error: "Unknown action" }, { status: 400 });
    }
    return Response.json(data);
  } catch (e) {
    return Response.json({ error: e.message }, { status: 502 });
  }
};
