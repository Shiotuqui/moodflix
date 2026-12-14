# Worked example: the wave plan used to add the Agent Console

| Wave | In parallel | Waits for |
|---|---|---|
| 1 | Rowan (architecture + risks), Ines (security rules), Lena (profiles SQL), Nico (manifest + SW), Sable + Wren (Agents page design) | nothing |
| 2 | Theo (agent-chat, agent-commit, agents.html), Nell (build script + netlify.toml), Mo (knowledge folders) | Ines's rules, Lena's SQL, Sable/Wren's design |
| 3 | Reviews: Ines→Theo, Wren→Theo's UI, Rowan→Nell; Quinn runs tests | wave 2 |
| 4 | Fixes from reviews, Dot checks links, Kai writes `docs/build-report.md` | wave 3 |

Hand-off note format:
`DONE: agent-commit.mjs | FILES: netlify/functions/agent-commit.mjs | NEEDS: security-engineer to review | DECISIONS FOR HUMAN: create GITHUB_TOKEN`
