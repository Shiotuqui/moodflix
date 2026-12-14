# Interviewing the experts (step 10)

Two ways to talk to the team:

1. **In Claude Code** (new session on this repo): type `@agent-<name>` and the question.
2. **In the live app**: `/agents.html` → sign in as super admin → pick the agent → ask.

## Questions for the interview round

| Agent | Question |
|---|---|
| `@agent-software-architect` (Rowan) | Read docs/ and docs/expert-roster.md. Draw the MoodFlix architecture as a text diagram (browser, service worker, Netlify Functions, TMDB, Gemini, Supabase, GitHub, Netlify redeploy), list the files, and name the three biggest risks with how you'd reduce each. |
| `@agent-tmdb-integrator` (Remy) | Which TMDB endpoints and fields do we use, how do we verify an AI pick, and what attribution must we show? |
| `@agent-recommendation-ai-engineer` (Juno) | How does the mood prompt work, how do you stop hallucinated titles, and what would make the picks better? |
| `@agent-security-engineer` (Ines) | The live app lets agents change our code from a chat page. How do we stop strangers from doing that or spending our API credits? Rules in order, and what each env var is for. |
| `@agent-pwa-mobile-engineer` (Nico) | What exactly makes MoodFlix installable on iPhone and Android? Checklist + the most common mistake. |

Record the answers (screenshots) for the hand-in; decisions they raise go to the orchestrator in one message.
