// Worked example (run: node knowledge/agent-console-engineer/examples/propose-and-apply.mjs)
// A real proposal shape from an agent, validated and applied exactly like agent-commit.mjs does,
// with GitHub mocked so it runs offline.

import { validateProposal, applyEdits } from "../../../netlify/functions/_lib/edits.mjs";

const fakeRepo = { "public/index.html": '<button class="go" id="go">Recommend for my mood</button>' };

const proposal = {
  agentId: "ux-designer-apple-hig",
  summary: "Clearer main button label",
  edits: [{ path: "public/index.html", find: "Recommend for my mood", replace: "Find something to watch" }],
};

const problem = validateProposal(proposal);
if (problem) throw new Error(problem);
const after = applyEdits(fakeRepo, proposal.edits);
console.log(after["public/index.html"]);

const bad = { edits: [{ path: "netlify/functions/agent-commit.mjs", find: "x", replace: "y" }] };
console.log("blocked:", validateProposal(bad));
if (!validateProposal(bad)) throw new Error("should be blocked");
console.log("OK");
