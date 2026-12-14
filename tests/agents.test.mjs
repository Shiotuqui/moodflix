import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { parseAgentFile } from "../netlify/functions/_lib/agents.mjs";

const dir = new URL("../.claude/agents/", import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith(".md"));

test("there is a full team, including the required roles", () => {
  const ids = files.map((f) => f.replace(".md", ""));
  for (const r of ["orchestrator", "agent-builder", "software-architect", "security-engineer", "agent-console-engineer",
    "pwa-mobile-engineer", "ui-designer-apple-liquid-glass", "ux-designer-apple-hig", "qa-engineer", "netlify-engineer", "tmdb-integrator"]) {
    assert.ok(ids.includes(r), `missing ${r}`);
  }
});

for (const f of files) {
  test(`agent ${f} is valid and wired to skills and knowledge`, () => {
    const a = parseAgentFile(readFileSync(new URL(f, dir), "utf8"));
    assert.equal(`${a.id}.md`, f);
    assert.ok(["opus", "sonnet", "haiku"].includes(a.model));
    assert.ok(a.persona && a.personality, "needs a name and personality");
    assert.match(a.instructions, /Before you answer/);
    for (const s of a.skills) assert.ok(existsSync(new URL(`../.claude/skills/${s}/SKILL.md`, import.meta.url)), `skill ${s}`);
    assert.ok(existsSync(new URL(`../knowledge/${a.id}/docs`, import.meta.url)), "knowledge/docs");
    assert.ok(existsSync(new URL(`../knowledge/${a.id}/examples`, import.meta.url)), "knowledge/examples");
  });
}
