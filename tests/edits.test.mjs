import { test } from "node:test";
import assert from "node:assert/strict";
import { isAllowedPath, validateProposal, applyEdits, extractJson } from "../netlify/functions/_lib/edits.mjs";

test("allow-list accepts public, docs, knowledge", () => {
  assert.ok(isAllowedPath("public/index.html"));
  assert.ok(isAllowedPath("docs/decisions.md"));
  assert.ok(isAllowedPath("knowledge/qa-engineer/docs/a.md"));
});

test("allow-list refuses functions, config, traversal and absolute paths", () => {
  for (const p of ["netlify/functions/agent-chat.mjs", "netlify.toml", ".claude/agents/x.md", "supabase/schema.sql",
    "public/../netlify.toml", "/public/index.html", "public//x", "public\\x", "", null]) {
    assert.equal(isAllowedPath(p), false, String(p));
  }
});

test("validateProposal enforces limits", () => {
  assert.equal(validateProposal({ edits: [] }), "Proposal has no edits");
  const six = Array.from({ length: 6 }, () => ({ path: "public/a", find: "x", replace: "y" }));
  assert.match(validateProposal({ edits: six }), /At most 5/);
  assert.match(validateProposal({ edits: [{ path: "netlify.toml", find: "a", replace: "b" }] }), /not allowed/);
  assert.equal(validateProposal({ edits: [{ path: "public/a", find: "a", replace: "b" }] }), null);
});

test("applyEdits replaces exactly one match", () => {
  const out = applyEdits({ "public/a": "hello world" }, [{ path: "public/a", find: "world", replace: "MoodFlix" }]);
  assert.equal(out["public/a"], "hello MoodFlix");
});

test("applyEdits refuses missing or ambiguous text", () => {
  assert.throws(() => applyEdits({ "public/a": "abc" }, [{ path: "public/a", find: "zzz", replace: "" }]), /not found/);
  assert.throws(() => applyEdits({ "public/a": "aa" }, [{ path: "public/a", find: "a", replace: "b" }]), /more than once/);
});

test("extractJson pulls JSON out of chatty model answers", () => {
  assert.deepEqual(extractJson('Sure! ```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(extractJson('[{"title":"Up"}]'), [{ title: "Up" }]);
  assert.equal(extractJson("no json here"), null);
});
