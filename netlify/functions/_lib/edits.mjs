// Safety rules for agent-proposed code changes (owned by Theo, reviewed by Ines).

export const ALLOWED_PREFIXES = ["public/", "docs/", "knowledge/"];
export const LIMITS = { edits: 5, findChars: 5000, replaceChars: 20000 };

export function isAllowedPath(path) {
  if (typeof path !== "string" || !path) return false;
  if (path.startsWith("/") || path.includes("\\") || path.includes("\0")) return false;
  if (path.split("/").some((seg) => seg === ".." || seg === "." || seg === "")) return false;
  return ALLOWED_PREFIXES.some((p) => path.startsWith(p));
}

// Validates the shape of a proposal: { summary, edits: [{ path, find, replace }] }.
export function validateProposal(p) {
  if (!p || typeof p !== "object" || !Array.isArray(p.edits)) return "Proposal has no edits";
  if (p.edits.length === 0) return "Proposal has no edits";
  if (p.edits.length > LIMITS.edits) return `At most ${LIMITS.edits} edits per proposal`;
  for (const e of p.edits) {
    if (!isAllowedPath(e.path)) return `Path not allowed: ${e.path}`;
    if (typeof e.find !== "string" || typeof e.replace !== "string") return "Each edit needs find and replace text";
    if (!e.find) return "find text cannot be empty";
    if (e.find.length > LIMITS.findChars || e.replace.length > LIMITS.replaceChars) return "Edit is too large";
  }
  return null;
}

// Applies find/replace edits to file contents. Each find must match exactly once.
// files: { [path]: text } → returns { [path]: newText }
export function applyEdits(files, edits) {
  const out = { ...files };
  for (const e of edits) {
    const text = out[e.path];
    if (typeof text !== "string") throw new Error(`File not found: ${e.path}`);
    const first = text.indexOf(e.find);
    if (first === -1) throw new Error(`Text to replace was not found in ${e.path}`);
    if (text.indexOf(e.find, first + 1) !== -1) throw new Error(`Text to replace appears more than once in ${e.path}`);
    out[e.path] = text.slice(0, first) + e.replace + text.slice(first + e.find.length);
  }
  return out;
}

// Pulls the first JSON object or array out of a model answer.
export function extractJson(text) {
  if (typeof text !== "string") return null;
  const starts = [text.indexOf("{"), text.indexOf("[")].filter((i) => i >= 0);
  if (!starts.length) return null;
  const start = Math.min(...starts);
  const end = Math.max(text.lastIndexOf("}"), text.lastIndexOf("]"));
  if (end <= start) return null;
  try { return JSON.parse(text.slice(start, end + 1)); } catch { return null; }
}
