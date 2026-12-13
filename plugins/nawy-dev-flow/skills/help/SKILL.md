---
name: help
description: Help for building in the repos with nawy-dev-flow - what the plugin is for, then a short menu of every dev skill with the exact command to type and example phrases, and pointers to the focused help topics (help-dev, help-pr, help-access, help-claude). Use when someone asks for help with building, coding, branches, worktrees, PRs, UAT or the dev commands ("help dev flow", "what are the dev commands", "how do I build a story"). General help or "where do I start" belongs to nawy-product-flow:help. Not for a specific error (access, db or diagnose handle those).
---

# Help: the menu

## First: what this plugin is (say it in these plain words)

Lets a product person build in the real Nawy repos without being a developer: one command gives you your own running copy of the product for a story, Claude builds with you, and one command checks the work and opens the pull request for the tech lead. Claude never merges.

What it can do:
- Set up a blank Mac or Windows PC and the repos, and get access (GitHub, VPN, database)
- Start a story in its own copy, build, review, open the PR
- Test stories on staging (UAT), check releases on production
- Find and fix bugs, map and health-check the code, audit AI costs

The three Nawy plugins (all from the `nawy` marketplace, one shared settings file):

| Plugin | For | Start with |
|---|---|---|
| `nawy-product-flow` | the product side: ideas, PRDs, stories to Jira, screen designs, reviews, roadmap, data, videos | `/nawy-product-flow:setup` |
| `nawy-dev-flow` | building in the real repos: your own running copy, a story to a PR for the tech lead, UAT, bug fixes | `/nawy-dev-flow:setup` |
| `nawy-design-flow` | one look without a designer: design system artifact, shared components, guardrails, page migration | `/nawy-design-flow:setup` |

## The menu

Show this table (keep it), then ask which topic they want. Plain words; they may be non-technical.

| I want to… | Say (or type) | Command |
|---|---|---|
| Set up my laptop and the repos | "set me up to build" | `/nawy-dev-flow:setup` |
| Get access (GitHub, VPN, database, AWS) | "how do I get VPN access", "my DB password expired" | `/nawy-dev-flow:access` |
| Start work on a story | `/nawy-dev-flow:start filters IMS-1234` | `/nawy-dev-flow:start` |
| Finish and open the PR | `/nawy-dev-flow:end filters` | `/nawy-dev-flow:end` |
| Check my change before the PR | "review my change" | `/nawy-dev-flow:review` |
| Test a story for bugs | "bug scan IMS-1234" / "UAT IMS-1234 on staging" | `/nawy-dev-flow:bug-scan` / `/nawy-dev-flow:uat-start`, `/nawy-dev-flow:uat-end` |
| Check a release on production | "release check for what went live today" | `/nawy-dev-flow:release-check` |
| Find why a bug happens (no fix yet) | "why does the units page show 0?" | `/nawy-dev-flow:diagnose` |
| Fix a reported bug | "fix IMS-2330" | `/nawy-dev-flow:bug-fix` (uses `/nawy-dev-flow:diagnose`) |
| Understand or clean up code | "map the backend", "health check" | `/nawy-dev-flow:architecture` / `/nawy-dev-flow:health` |
| See where we use AI and what it costs | "AI audit of the backend" | `/nawy-dev-flow:ai-audit` |
| Know where my files go, tidy my folders | "where do my files go", "tidy my workspace" | `/nawy-dev-flow:workspace` |
| Teach the plugin something new | "remember this for everyone" | `/nawy-dev-flow:improve-flow` |
| Connect my app to data (local copy or staging), fix "no data" | "switch my copy to the local DB" | `/nawy-dev-flow:db` |
| Repo rules | "what are the rules of this repo" | `/nawy-dev-flow:conventions` |

Topics, each one screen:
- `/nawy-dev-flow:help-dev` — how start → build → end works.
- `/nawy-dev-flow:help-pr` — how the PR is opened and what the reviewer sees.
- `/nawy-dev-flow:help-access` — access in one page.
- `/nawy-dev-flow:help-claude` — the 20 Claude Code commands and habits worth knowing.

Always true: work ends in a PR; Claude never merges, never pushes to testing/staging/main/prod, never runs a
migration outside your laptop, and asks before anything leaves your computer.

General help and the product side: `/nawy-product-flow:help`. Every skill with examples: https://nawy-product-plugins.vercel.app
