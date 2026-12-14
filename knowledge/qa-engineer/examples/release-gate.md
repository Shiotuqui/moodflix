# Worked example: release gate run for the Agent Console build

```
$ node --test
✔ allow-list accepts public, docs, knowledge
✔ allow-list refuses functions, config, traversal and absolute paths
✔ validateProposal enforces limits
✔ applyEdits replaces exactly one match
✔ applyEdits refuses missing or ambiguous text
✔ extractJson pulls JSON out of chatty model answers
✔ there is a full team, including the required roles
✔ agent <each of 14 agents> is valid and wired to skills and knowledge
$ node scripts/build-agents.mjs   → Built 14 agents, 10 skills
```
Manual browser pass at 390 px and 1280 px: home, trending, search, watchlist, /agents.html (signed out) — no console errors.
