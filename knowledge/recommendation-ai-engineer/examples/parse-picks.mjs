// Worked example (run: node knowledge/recommendation-ai-engineer/examples/parse-picks.mjs)
// Models sometimes wrap JSON in prose or code fences. This is how recommend.mjs reads the answer safely.

function parsePicks(text) {
  try {
    const arr = JSON.parse(text.slice(text.indexOf("["), text.lastIndexOf("]") + 1));
    return arr.filter((p) => p && typeof p.title === "string" && ["movie", "tv"].includes(p.type)).slice(0, 6);
  } catch {
    return [];
  }
}

const raw = 'Here you go!\n```json\n[{"title":"Paddington 2","type":"movie","why":"Pure comfort after a rough week"},{"title":"Ted Lasso","type":"tv","why":"Kind and funny"},{"title":"Bad","type":"song"}]\n```';
const picks = parsePicks(raw);
console.log(picks);
if (picks.length !== 2) throw new Error("expected 2 valid picks");
console.log("OK");
