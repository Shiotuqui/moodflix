# Worked example: the Agent Console flow and its copy

1. **See the team** (no login): cards with name, role, brain, skills, knowledge count.
2. **Pick an agent** → panel: "Chat with Theo · agent-console-engineer · opus".
3. **Not signed in** → "Sign in to chat with the team. Only the project owner can talk to agents." [Sign in]
4. **Signed in, not admin** → "You're signed in, but only the super admin can use the agents."
5. **Ask** → "Theo is thinking…" (aria-live).
6. **Propose a change** (toggle) → diff card: summary, each edit as red/green lines.
7. **Approve and commit** → "Committed. Netlify is redeploying — refresh in about a minute." + commit link.
   **Discard** → nothing changes.
