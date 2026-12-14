// Parses a Claude Code subagent file (.claude/agents/<name>.md) into plain data.
// Pure function: used by scripts/build-agents.mjs and by the tests.

export function parseAgentFile(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error("Agent file has no frontmatter");
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith("[") && v.endsWith("]")) {
      v = v.slice(1, -1).split(",").map((s) => s.trim()).filter(Boolean);
    }
    meta[kv[1]] = v;
  }
  const body = m[2].trim();
  const persona = (body.match(/\*\*Name:\*\*\s*(.+)/) || [])[1]?.trim() || meta.name;
  const personality = (body.match(/\*\*Personality:\*\*\s*(.+)/) || [])[1]?.trim() || "";
  const title = (body.match(/^#\s+(.+)$/m) || [])[1]?.trim() || meta.name;
  if (!meta.name) throw new Error("Agent file is missing name");
  return {
    id: meta.name,
    title,
    persona,
    personality,
    description: meta.description || "",
    model: ["opus", "sonnet", "haiku"].includes(meta.model) ? meta.model : "sonnet",
    skills: Array.isArray(meta.skills) ? meta.skills : meta.skills ? [meta.skills] : [],
    instructions: body,
  };
}
