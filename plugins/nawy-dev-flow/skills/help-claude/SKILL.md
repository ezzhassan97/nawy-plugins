---
name: help-claude
description: A one-screen cheat sheet of the 20 most useful Claude Code commands and habits for Nawy's product squad - plan mode, /clear, /compact, /model, @files, /code-review, plugin updates, worktrees, permissions. Use when someone asks "how do I use Claude Code", "Claude basics", "useful commands", "what is plan mode", "how do I update the plugins", or is new to Claude Code.
---

# Claude Code: 20 things worth knowing

| # | Do | How | When |
|---|---|---|---|
| 1 | Plan first | Shift+Tab until "plan mode" | anything bigger than a small fix: read the plan, then approve |
| 2 | Fresh start | `/clear` | new task; old context only confuses |
| 3 | Shrink the chat | `/compact` | a long session getting slow or forgetful |
| 4 | Pick the model | `/model` | stronger for hard work, faster for simple |
| 5 | Point at files | type `@` and a file name | "fix the title in @src/pages/Units.tsx" |
| 6 | Paste a screenshot | drag it in, or Ctrl+V | show the bug or the design |
| 7 | Stop it | Esc | it's going the wrong way; then say what you want |
| 8 | Go back | Esc twice | rewind to an earlier message |
| 9 | Review a change | `/code-review` | before a PR (the `review` skill runs it for you) |
| 10 | Clean it up | `/simplify` | after it works, to cut extra code |
| 11 | Security pass | `/security-review` | logins, payments, uploads, user data |
| 12 | See plugins | `/plugin` | install, update, turn on auto-update |
| 13 | Update Nawy plugins | `/plugin marketplace update nawy`, then `/reload-plugins` | when the changelog says there's something new |
| 14 | Permissions | `/permissions` | stop it asking about a safe command each time |
| 15 | Parallel work | one `start` folder per story (worktree copies) | two stories at once, no clashes |
| 16 | Background tasks | it runs servers in the background; ask "what's running?" | apps during start |
| 17 | Remember a rule | "always …" / "never …" → it saves to AGENTS.md | a rule for every future session |
| 18 | Resume | `claude --continue` or `/resume` | pick up yesterday's session |
| 19 | Context check | `/context` | see what is filling the memory |
| 20 | Help | `/help`, or `/nawy-dev-flow:help` | lost |

Habits: one task per session · say the goal, not the steps · ask "show me before you change it" · let it run the
checks, then read its summary · never paste passwords · when it's wrong, say what's wrong in one line.
