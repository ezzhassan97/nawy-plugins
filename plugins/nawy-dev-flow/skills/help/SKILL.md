---
name: help
description: A short menu of everything the nawy-dev-flow plugin does, with example phrases, and pointers to the focused help topics (help-dev, help-pr, help-access, help-claude). Use when someone asks "help", "what can you do", "what are the commands", "how does this plugin work", "where do I start", or seems lost. Not for a specific error (access, db or diagnose handle those).
---

# Help: the menu

Show this table (keep it), then ask which topic they want. Plain words; they may be non-technical.

| I want to… | Say (or type) | Skill |
|---|---|---|
| Set up my laptop and the repos | "set me up to build" | `setup` |
| Get access (GitHub, VPN, database, AWS) | "how do I get VPN access", "my DB password expired" | `access` |
| Start work on a story | `/nawy-dev-flow:start filters IMS-1234` | `start` |
| Finish and open the PR | `/nawy-dev-flow:end filters` | `end` |
| Check my change before the PR | "review my change" | `review` |
| Test a story for bugs | "bug scan IMS-1234" / "UAT IMS-1234 on staging" | `bug-scan` / `uat-start`, `uat-end` |
| Check a release on production | "release check for what went live today" | `release-check` |
| Find why a bug happens (no fix yet) | "why does the units page show 0?" | `diagnose` |
| Fix a reported bug | "fix IMS-2330" | `bug-fix` (uses `diagnose`) |
| Understand or clean up code | "map the backend", "health check" | `architecture` / `health` |
| See where we use AI and what it costs | "AI audit of the backend" | `ai-audit` |
| Know where my files go, tidy my folders | "where do my files go", "tidy my workspace" | `workspace` |
| Teach the plugin something new | "remember this for everyone" | `improve-flow` |
| Connect my app to data (local copy or staging), fix "no data" | "switch my copy to the local DB" | `db` |
| Repo rules | "what are the rules of this repo" | `conventions` |

Topics, each one screen:
- `/nawy-dev-flow:help-dev` — how start → build → end works.
- `/nawy-dev-flow:help-pr` — how the PR is opened and what the reviewer sees.
- `/nawy-dev-flow:help-access` — access in one page.
- `/nawy-dev-flow:help-claude` — the 20 Claude Code commands and habits worth knowing.

Always true: work ends in a PR; Claude never merges, never pushes to testing/staging/main/prod, never runs a
migration outside your laptop, and asks before anything leaves your computer.
