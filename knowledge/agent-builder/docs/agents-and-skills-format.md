Source: https://code.claude.com/docs/en/sub-agents · https://code.claude.com/docs/en/skills · Retrieved 2026-12-14

# File formats

## Subagent (`.claude/agents/<name>.md`)
```markdown
---
name: security-engineer          # lowercase-hyphen, must match how it is called (@agent-security-engineer)
description: When to use it      # Claude routes work based on this, make it specific
tools: Read, Grep, Glob          # optional; omit to inherit all tools
model: opus                      # opus | sonnet | haiku | inherit
skills: [secure-by-design]       # skills preloaded into the agent
---
System prompt...
```

## Skill (`.claude/skills/<skill>/SKILL.md`)
```markdown
---
name: secure-by-design
description: What it covers and when to use it
---
Instructions, checklists, links...
```
Skills can include extra files next to `SKILL.md` (scripts, templates) referenced from it.

## Rules we follow
- One responsibility per agent; shared rules move into a skill.
- Every agent ends with "Before you answer: read knowledge/<agent>/ first".
