// Agent Console: chat with one agent of the team (super_admin only).
// Each agent answers with its own instructions, its knowledge folder and its own brain.
// mode "propose": the agent returns small find/replace edits for review; nothing is changed here.

import team from "./_data/agents.mjs";
import { requireSuperAdmin } from "./_lib/auth.mjs";
import { think } from "./_lib/brain.mjs";
import { extractJson, isAllowedPath, validateProposal } from "./_lib/edits.mjs";

const MAX_MSG = 2000;
const MAX_TURNS = 10;
const MAX_FILE_CONTEXT = 60000;

async function readRepoFile(path, req) {
  const repo = process.env.GITHUB_REPO || "Shiotuqui/moodflix";
  const branch = process.env.GITHUB_BRANCH || "main";
  if (process.env.GITHUB_TOKEN) {
    const r = await fetch(`https://api.github.com/repos/${repo}/contents/${path}?ref=${branch}`, {
      headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: "application/vnd.github.raw+json", "X-GitHub-Api-Version": "2022-11-28" },
    });
    if (r.ok) return r.text();
  }
  if (path.startsWith("public/")) {
    const r = await fetch(new URL("/" + path.slice(7), req.url));
    if (r.ok) return r.text();
  }
  return null;
}

export default async (req) => {
  if (req.method !== "POST") return Response.json({ error: "POST only" }, { status: 405 });
  const gate = await requireSuperAdmin(req);
  if (gate.error) return Response.json({ error: gate.error }, { status: gate.status });

  let body;
  try { body = await req.json(); } catch { return Response.json({ error: "Bad JSON" }, { status: 400 }); }
  const { agentId, message = "", history = [], mode = "chat" } = body;
  const agent = team.agents.find((a) => a.id === agentId);
  if (!agent) return Response.json({ error: "Unknown agent" }, { status: 404 });
  if (!message.trim() || message.length > MAX_MSG) return Response.json({ error: `Message must be 1–${MAX_MSG} characters` }, { status: 400 });

  const knowledge = agent.knowledge.map((k) => `### ${k.path}\n${k.content}`).join("\n\n");
  let system = `You are ${agent.persona}, the ${agent.id} on the MoodFlix agent team. You are talking to the project owner (super admin) on the Agents page of the live app.

${agent.instructions}

## Your knowledge folder (read it first and prefer it over memory)
${knowledge || "(empty)"}

## Team
${team.agents.map((a) => `- ${a.persona} (${a.id}, ${a.model}): ${a.description}`).join("\n")}

Answer in character, briefly and concretely. If another expert should do something, say which one.`;

  if (mode === "propose") {
    const named = [...new Set((message.match(/(?:public|docs|knowledge)\/[\w./-]+/g) || []).filter(isAllowedPath))];
    const paths = named.length ? named.slice(0, 3) : ["public/index.html"];
    let used = 0;
    const files = [];
    for (const p of paths) {
      const t = await readRepoFile(p, req);
      if (t && used + t.length <= MAX_FILE_CONTEXT) { files.push(`=== FILE: ${p} ===\n${t}\n=== END ${p} ===`); used += t.length; }
    }
    if (!files.length) return Response.json({ error: "Could not read the file to change" }, { status: 502 });
    system += `

## You are proposing a code change
Allowed paths: public/, docs/, knowledge/. Current files:
${files.join("\n\n")}

Reply with ONLY a JSON object:
{"reply": "what you changed and why, 1-3 sentences, in character",
 "summary": "short commit message",
 "edits": [{"path": "public/index.html", "find": "exact text copied from the file, unique, a few lines", "replace": "new text"}]}
Rules: at most 5 edits; every "find" must be copied exactly from the file above and appear only once; keep edits small.`;
  }

  const messages = [
    ...history.slice(-MAX_TURNS).filter((m) => m && typeof m.content === "string")
      .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content.slice(0, MAX_MSG * 2) })),
    { role: "user", content: message },
  ];

  try {
    const out = await think({ model: agent.model, system, messages, json: mode === "propose" });
    if (mode !== "propose") return Response.json({ reply: out.text, brain: out.brain });
    const proposal = extractJson(out.text);
    const problem = validateProposal(proposal);
    if (problem) return Response.json({ reply: proposal?.reply || out.text, brain: out.brain, proposalError: problem });
    return Response.json({ reply: proposal.reply || "", brain: out.brain, proposal: { agentId, summary: proposal.summary || "Agent change", edits: proposal.edits } });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 502 });
  }
};
