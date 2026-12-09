# nawy-plugins

One repo and one Claude Code marketplace (named `nawy`) holding **two plugins**: `nawy-product-flow` (stories,
specs, designs, reviews) and `nawy-dev-flow` (build in the real repos, always ending in a PR). Start in 3 steps:

```
/plugin marketplace add NawyRE/nawy-plugins
/plugin install nawy-product-flow@nawy
/plugin install nawy-dev-flow@nawy
```
Then restart Claude Code and say **"I'm new, set me up"**. Everything else below is detail.

For Nawy's product squads: product owners and PMs who ideate, write requirements, design, build and test in the real
repos, and always end in a pull request for the tech lead. Private to Nawy. "The owner" below is Ezz Hassan, who
owns this repo and the product workspace site.

| Plugin | For | Skills |
|---|---|---|
| `nawy-dev-flow` | building in the repos | `setup`, `start`, `end`, `conventions`, `db`, `uat-start`, `uat-end`, `health`, `diagnose` |
| `nawy-product-flow` | the product side | `setup`, `story`, `ideate`, `prd`, `design`, `review`, `standup`, `monthly-review`, `qbr`, `roadmap`, `demo-video`, `publish` |

Recommended third-party plugins, listed in the same marketplace: `ponytail` (smallest change that works),
`mattpocock-skills` (grilling, TDD, code review, diagnosing bugs), `impeccable` (frontend design quality).

## Install, in detail

You need Claude Code (the desktop app's Code tab or the `claude` terminal app), on a Mac, signed in to the GitHub
account that sees the NawyRE organization. Run the three lines above in Claude Code (they are slash commands, not
terminal commands; in a terminal use `claude plugin marketplace add NawyRE/nawy-plugins` and `claude plugin install …`).

Setup is `/nawy-product-flow:setup` (everyone), then `/nawy-dev-flow:setup` (only if you will build). Each asks a few
multiple-choice questions, checks your tools, installs the recommended plugins and writes your settings to
`~/.claude/nawy/config.json`, one file both plugins share, outside the plugins so updates never touch it. Running a
setup again is safe: it shows your settings and changes only what you pick.

## Use

| Say | Runs |
|---|---|
| "write a story from these screenshots" | `story` → Markdown, then Jira on your yes |
| "brainstorm X" / "write a PRD for X" / "prototype the X screen" | `ideate` / `prd` / `design` |
| `/nawy-dev-flow:start filters IMS-1234` | story → branch → your own running copy of the repos |
| `/nawy-dev-flow:end filters` | checks → summary for your yes → PRs with story, test steps, screenshots → reviewer messaged. Never merges |
| "UAT IMS-1234 on staging" | `uat-start` / `uat-end` |
| "standup" / "weekly review for Sunday" / "monthly review" / "QBR" / "roadmap" | the product skills |
| "publish this page" | `publish` → a PR to the product workspace site; its owner deploys |

Your setup can add shortcuts with your own prefix (`/jd-start`, `/jd-story`).

## Update

```
/plugin marketplace update nawy
```
then restart Claude Code. Your config, workspace and shortcuts stay; `start` refreshes the workspace's copy of the
scripts by itself. Run a `setup` again only if the changelog says so.

## Add your own skill

1. Clone this repo, branch `<your-initials>/<what>`.
2. Copy a neighbour: `plugins/<plugin>/skills/<name>/SKILL.md` with `name` and a `description` that says when to use it
   (and when not).
3. Try it: `claude --plugin-dir ./plugins/<plugin>`, ask for it in plain words.
4. `sh scripts/validate.sh`, bump the version, a line in `CHANGELOG.md`, open a PR. The owner reviews and merges.

Full rules: [CONTRIBUTING.md](CONTRIBUTING.md). A skill only for you can live in `~/.claude/skills/` instead.

## Safe by default

Never merges or approves a PR, never pushes to main/staging/test/prod, never runs a migration outside your local
database, never touches deployed things, never reads passwords into the chat, never probes a database tunnel. Every
piece of work ends in a PR for the tech lead, and nothing goes to GitHub, Jira or Slack before you say yes. Both
plugins also carry a hook that blocks `gh pr merge`, PR approvals, pushes to protected branches and deploys, even if
a session drifts.

Changes: [CHANGELOG.md](CHANGELOG.md).
