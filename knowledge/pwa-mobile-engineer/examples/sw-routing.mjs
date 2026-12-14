// Worked example (run: node knowledge/pwa-mobile-engineer/examples/sw-routing.mjs)
// The routing decision inside public/sw.js, as a pure function so it can be tested.

function strategy(method, url) {
  const u = new URL(url);
  if (method !== "GET") return "network-only";
  if (u.pathname.startsWith("/.netlify/functions/")) return "network-only"; // fresh data, auth tokens
  if (u.origin !== "https://moodflix.example") return "network-only";       // fonts, TMDB images: browser cache
  if (/\.(png|svg|webmanifest|json)$/.test(u.pathname)) return "cache-first";
  return "network-first";
}

const cases = [
  ["GET", "https://moodflix.example/", "network-first"],
  ["GET", "https://moodflix.example/icons/icon-192.png", "cache-first"],
  ["GET", "https://moodflix.example/.netlify/functions/recommend", "network-only"],
  ["POST", "https://moodflix.example/.netlify/functions/agent-chat", "network-only"],
];
for (const [m, u, want] of cases) {
  const got = strategy(m, u);
  console.log(m, u, "→", got);
  if (got !== want) throw new Error(`expected ${want}`);
}
console.log("OK");
