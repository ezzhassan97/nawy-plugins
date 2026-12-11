# nawy-plugins

One repo and one Claude Code marketplace (named `nawy`) holding **three plugins**: `nawy-product-flow` (stories,
specs, designs, reviews, analytics), `nawy-dev-flow` (from a blank Mac to building in the real repos, always
ending in a PR) and `nawy-design-flow` (one design system per product without a designer: design artifact,
component library, guardrails). Start in 3 steps:

```
/plugin marketplace add ezzhassan97/nawy-plugins
/plugin install nawy-product-flow@nawy
/plugin install nawy-dev-flow@nawy
/plugin install nawy-design-flow@nawy
```
Then run `/reload-plugins` (or restart Claude Code) and run `/nawy-product-flow:setup` (or say **"I'm new, set me up"**).
Guide with every skill: https://nawy-product-plugins.vercel.app. Everything else below is detail.

For Nawy's product squads: product owners and PMs, technical or not, who ideate, write requirements, design, build
and test in the real repos, and always end in a pull request for the tech lead. Private to Nawy. "The owner" below is
Ezz Hassan, who owns this repo and the product workspace site.

| Plugin | For | Every skill, step by step |
|---|---|---|
| `nawy-product-flow` | the product side: stories, PRDs, designs, reviews, standups, QBRs, roadmap, analytics, demo videos | [docs/skills-product-flow.md](docs/skills-product-flow.md) |
| `nawy-dev-flow` | building: setup, access, start → review → end (PR), UAT, bug scan and fix, architecture, health, AI audit, help | [docs/skills-dev-flow.md](docs/skills-dev-flow.md) |
| `nawy-design-flow` | one look without a designer: onboard a product, scan → design system artifact → component library → guardrails → migrate pages | [docs/skills-design-flow.md](docs/skills-design-flow.md) |

Guide: https://nawy-product-plugins.vercel.app (built from [`site/`](site/): an overview and one page per plugin), every skill with what to say,
what you get and an example. It rebuilds itself from the skills on every merge to `main`.

Recommended third-party plugins, listed in the same marketplace: `ponytail` (smallest change that works),
`mattpocock-skills` (grilling, TDD, code review, diagnosing bugs), `impeccable` (frontend design quality).

## Install, in detail (first run)

1. **Claude Code**: the Claude desktop app's Code tab, or the `claude` terminal app.
2. **GitHub access to this private repo**: send the owner your GitHub username and accept the collaborator invite
   (this repo is on the owner's account, so NawyRE membership alone does not give access; NawyRE access is still
   needed later to build in the product repos: `/nawy-dev-flow:help-access`). On the Mac: `brew install gh`, then
   `gh auth login` and `gh auth setup-git`, so Claude Code can fetch the private marketplace. (No Homebrew yet? Paste
   the one-liner from https://brew.sh into Terminal first, or ask Claude in any folder "help me install Homebrew
   and gh".)
3. Run the lines above inside Claude Code (slash commands; in a terminal: `claude plugin marketplace add
   ezzhassan97/nawy-plugins`, then `claude plugin install <name>@nawy` for nawy-product-flow, nawy-dev-flow and
   nawy-design-flow).
4. `/nawy-product-flow:setup` (everyone, the one start); it hands over to `/nawy-dev-flow:setup` (only if you will
   build) and `/nawy-design-flow:setup` (only if you own a product's look). Each asks a few
   multiple-choice questions, checks your tools, creates one folder per product (`~/nawy/<product>/`) and writes your
   settings to `~/.claude/nawy/config.json`, one file all three plugins share, outside the plugins so updates never touch
   it. Running a setup again is safe: it shows your settings and changes only what you pick.

Lost at any point: `/nawy-product-flow:help` (start here), `/nawy-dev-flow:help`, `/nawy-design-flow:help`.

## Use

| Say | Runs |
|---|---|
| "write a story from these screenshots" | `story` → Markdown, then Jira on your yes |
| "brainstorm X" / "write a PRD for X" / "prototype the X screen" | `ideate` / `prd` / `design` |
| "walk me through access" / "my DB password expired" | `access` |
| `/nawy-dev-flow:start filters IMS-1234` | story → branch → your own running copy of the repos |
| `/nawy-dev-flow:end filters` | checks → `review` → summary for your yes → PRs with story, test steps, screenshots → reviewer messaged. Never merges |
| "bug scan IMS-1234" / "fix IMS-2330" | `bug-scan` / `bug-fix` |
| "UAT IMS-1234 on staging" | `uat-start` / `uat-end` |
| "release check for what went live today" | `release-check`: released stories checked on production, read-only → Done or a Production Bug |
| "map the backend" / "AI audit" / "health check" | `architecture` / `ai-audit` / `health` |
| "standup" / "weekly review for Sunday" / "monthly review" / "QBR" / "roadmap" | the product skills |
| "set up design flow for E-realty" / "design audit" | `nawy-design-flow:setup` / `scan` |
| "build our design system artifact" / "build the component library" | `system` / `library` |
| "install the design guardrails" / "migrate the units page" | `guard` / `migrate` |
| "publish this page" | `publish` → a PR to the product workspace site; its owner deploys |
| "remember this for everyone" | `improve-flow` → a PR to this repo |

Your setup can add shortcuts with your own prefix (`/jd-start`, `/jd-story`).

## Update

When this repo changes (the owner bumps the version on every release; without a bump Claude Code does not see the
change), each teammate runs, inside Claude Code:

```
/plugin marketplace update nawy
/reload-plugins
```

If a plugin still shows the old version in `/plugin`, run in a terminal `claude plugin update nawy-dev-flow@nawy`
(and `nawy-product-flow@nawy`, `nawy-design-flow@nawy`), then `/reload-plugins` or a new session.

**Auto-update (optional, recommended)**: `/plugin` → Marketplaces → `nawy` → turn on auto-update. It is off by
default for private marketplaces. Because the repo is private, background updates only work if git can fetch without
asking: keep `gh auth setup-git` done (above) or an SSH key in your keychain; otherwise the update fails quietly and
you keep the old version, so the manual lines above still work.

Your config, workspace and shortcuts stay; `start` refreshes the workspace's copy of the scripts by itself. Run a
`setup` again only if the changelog says so.

## Add your own skill

1. Clone this repo, branch `<your-initials>/<what>`.
2. Copy a neighbour: `plugins/<plugin>/skills/<name>/SKILL.md` with `name` and a `description` that says when to use it
   (and when not).
3. Try it: `claude --plugin-dir ./plugins/<plugin>`, ask for it in plain words.
4. `sh scripts/validate.sh`, bump the version, a line in `CHANGELOG.md`, open a PR. The owner reviews and merges.

Or let Claude do it: say "remember this for everyone" (the `improve-flow` skill). Full rules:
[CONTRIBUTING.md](CONTRIBUTING.md). A skill only for you can live in `~/.claude/skills/` instead.

## Safe by default

Never merges or approves a PR, never pushes to main/staging/test/testing/prod, never runs a migration outside your
local database, never touches deployed things, never reads passwords into the chat, never probes a database tunnel.
Every piece of work ends in a PR for the tech lead, and nothing goes to GitHub, Jira or Slack before you say yes. Both
plugins also carry a hook that blocks `gh pr merge`, PR approvals, pushes to protected branches and deploys, even if
a session drifts.

Changes: [CHANGELOG.md](CHANGELOG.md).
