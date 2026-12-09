# Nawy plugins

Claude Code plugins for Nawy's product squads: product owners and PMs who ideate, write requirements, design, build
and test in the real repos, and always end in a pull request for the tech lead. Private to Nawy.

| Plugin | For | Skills |
|---|---|---|
| `nawy-dev-flow` | building in the repos | `setup`, `start`, `end`, `conventions`, `db`, `uat-start`, `uat-end`, `health`, `diagnose` |
| `nawy-product-flow` | the product side | `setup`, `story`, `ideate`, `prd`, `design`, `review`, `standup`, `monthly-review`, `qbr`, `roadmap`, `demo-video`, `publish` |

Recommended third-party plugins, listed in the same marketplace: `ponytail` (smallest change that works),
`mattpocock-skills` (grilling, TDD, code review, diagnosing bugs), `impeccable` (frontend design quality).

## Install

You need Claude Code (the desktop app's Code tab or the `claude` terminal app), on a Mac, signed in to the GitHub
account that sees the NawyRE organization.

```
/plugin marketplace add NawyRE/nawy-plugins
/plugin install nawy-product-flow@nawy
/plugin install nawy-dev-flow@nawy
```

Then in a new session: **"set me up"** (`/nawy-product-flow:setup`, then `/nawy-dev-flow:setup` if you will build).
Setup asks a few multiple-choice questions, checks your tools, installs the recommended plugins and writes your
settings to `~/.claude/nawy/config.json` (outside the plugins, so updates never overwrite it).

## Use

| Say | Runs |
|---|---|
| "write a story from these screenshots" | `story` → Markdown, then Jira on your yes |
| "brainstorm X" / "write a PRD for X" / "prototype the X screen" | `ideate` / `prd` / `design` |
| `/nawy-dev-flow:start filters IMS-1234` | story → branch → your own running copy of the repos |
| `/nawy-dev-flow:end filters` | checks → PRs with story, test steps, screenshots → reviewer messaged. Never merges |
| "UAT IMS-1234 on staging" | `uat-start` / `uat-end` |
| "standup" / "weekly review for Sunday" / "monthly review" / "QBR" / "roadmap" | the product skills |
| "publish this page" | `publish` → a PR to the product workspace site; its owner deploys |

Your setup can add shortcuts with your own prefix (`/jd-start`, `/jd-story`).

## Update

```
/plugin marketplace update nawy
```
then restart Claude Code. Your config stays. Run a `setup` again only if the changelog says so.

## Safe by default

Never merges or approves a PR, never pushes to main/staging/test/prod, never runs a migration outside your local
database, never touches deployed things, never reads passwords into the chat, never probes a database tunnel. Every
piece of work ends in a PR for the tech lead.

Contributing: [CONTRIBUTING.md](CONTRIBUTING.md). Changes: [CHANGELOG.md](CHANGELOG.md).
