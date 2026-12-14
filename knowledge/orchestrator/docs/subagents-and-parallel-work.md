Source: https://code.claude.com/docs/en/sub-agents · Retrieved 2026-12-14

# Subagents and running work in parallel

- A subagent is a Markdown file in `.claude/agents/` with YAML frontmatter (`name`, `description`, optional `tools`, `model`, `skills`) and a system prompt as the body.
- Claude picks a subagent from its `description`, or the user calls one explicitly with `@agent-<name>`.
- Each subagent runs in **its own context window**, so long research by one expert does not crowd the lead's context.
- Several subagents can be launched in one turn and run **concurrently**; the lead receives each one's final report.
- Agents created during a session may only load in the **next** session.

## How Kai uses this
1. Wave = all tasks whose inputs exist. Launch them in one turn.
2. Wait only on true dependencies (e.g. Theo's console needs Lena's profiles table and Ines's rules).
3. Peer reviews are their own wave and also run in parallel.
