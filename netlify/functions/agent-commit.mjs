// Agent Console: the super admin clicked Approve. Re-check everything, apply the edits,
// commit to GitHub through the Contents API. Netlify then redeploys from main.

import { requireSuperAdmin } from "./_lib/auth.mjs";
import { applyEdits, validateProposal } from "./_lib/edits.mjs";
import team from "./_data/agents.mjs";

const GH = "https://api.github.com";

export default async (req) => {
  if (req.method !== "POST") return Response.json({ error: "POST only" }, { status: 405 });
  const gate = await requireSuperAdmin(req);
  if (gate.error) return Response.json({ error: gate.error }, { status: gate.status });

  const token = process.env.GITHUB_TOKEN;
  if (!token) return Response.json({ error: "Approve is turned off: GITHUB_TOKEN is not set in Netlify." }, { status: 503 });
  const repo = process.env.GITHUB_REPO || "Shiotuqui/moodflix";
  const branch = process.env.GITHUB_BRANCH || "main";

  let proposal;
  try { proposal = await req.json(); } catch { return Response.json({ error: "Bad JSON" }, { status: 400 }); }
  const problem = validateProposal(proposal);
  if (problem) return Response.json({ error: problem }, { status: 400 });
  const agent = team.agents.find((a) => a.id === proposal.agentId);
  const who = agent ? `${agent.persona} (${agent.id})` : "agent";

  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  const paths = [...new Set(proposal.edits.map((e) => e.path))];

  try {
    const current = {}, shas = {};
    for (const p of paths) {
      const r = await fetch(`${GH}/repos/${repo}/contents/${p}?ref=${branch}`, { headers });
      if (!r.ok) throw new Error(`Could not read ${p} from GitHub (${r.status})`);
      const f = await r.json();
      current[p] = Buffer.from(f.content, "base64").toString("utf8");
      shas[p] = f.sha;
    }
    const updated = applyEdits(current, proposal.edits);
    const commits = [];
    for (const p of paths) {
      const r = await fetch(`${GH}/repos/${repo}/contents/${p}`, {
        method: "PUT",
        headers: { ...headers, "content-type": "application/json" },
        body: JSON.stringify({
          message: `agent: ${String(proposal.summary || "change").slice(0, 120)} (by ${who}, approved by ${gate.user.email})`,
          content: Buffer.from(updated[p], "utf8").toString("base64"),
          sha: shas[p],
          branch,
        }),
      });
      if (!r.ok) throw new Error(`GitHub refused the commit for ${p} (${r.status}): ${(await r.text()).slice(0, 160)}`);
      const d = await r.json();
      commits.push({ path: p, url: d.commit?.html_url });
    }
    return Response.json({ ok: true, commits });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 409 });
  }
};
