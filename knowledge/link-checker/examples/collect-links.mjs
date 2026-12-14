// Worked example (run: node knowledge/link-checker/examples/collect-links.mjs)
// Collects every external link Dot must check.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../../../", import.meta.url).pathname;
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = [...walk(join(root, "docs")), join(root, "README.md")].filter((f) => f.endsWith(".md"));
const links = new Set();
for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/https?:\/\/[^\s)<>`|"]+/g)) links.add(m[0].replace(/[.,]$/, ""));
console.log(`${links.size} unique links in ${files.length} files`);
if (!links.size) throw new Error("no links found");
console.log("OK");
