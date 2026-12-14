# Worked example: Ines's review of agent-commit.mjs

| Check | Result |
|---|---|
| Calls `requireSuperAdmin(req)` before any work | ✅ first line after method check |
| Token only from `process.env.GITHUB_TOKEN`, never returned | ✅ |
| Re-validates the proposal server-side (does not trust the browser's copy) | ✅ `validateProposal` + `isAllowedPath` |
| Each `find` must match exactly once | ✅ `applyEdits` throws otherwise |
| Commit message records which agent and which admin | ✅ |
| Disabled cleanly when token missing | ✅ 503 "Approve is turned off" |
| Errors don't leak secrets | ✅ only status + first 160 chars of GitHub's message |

Verdict: approved. Proven by `tests/edits.test.mjs` (traversal, absolute paths, config files all refused).
