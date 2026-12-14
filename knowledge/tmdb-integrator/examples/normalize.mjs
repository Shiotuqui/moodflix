// Worked example (run: node knowledge/tmdb-integrator/examples/normalize.mjs)
// The exact normaliser MoodFlix uses for every TMDB result, tested on a real-shaped sample.

const pick = (r) => ({
  id: r.id,
  type: r.media_type || (r.title ? "movie" : "tv"),
  title: r.title || r.name,
  year: (r.release_date || r.first_air_date || "").slice(0, 4),
  rating: r.vote_average ? Math.round(r.vote_average * 10) / 10 : null,
  poster: r.poster_path,
});

const sample = [
  { id: 194, media_type: "movie", title: "Amélie", release_date: "2001-04-25", vote_average: 7.876, poster_path: "/x.jpg" },
  { id: 2316, media_type: "tv", name: "The Office", first_air_date: "2005-03-24", vote_average: 8.6, poster_path: "/y.jpg" },
  { id: 1, media_type: "person", name: "Someone" },
];

const out = sample.filter((x) => x.media_type !== "person").map(pick);
console.log(out);
if (out.length !== 2 || out[0].rating !== 7.9 || out[1].year !== "2005") throw new Error("normaliser broke");
console.log("OK");
