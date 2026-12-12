---
name: setup
description: The one place to start for anyone new to the Nawy plugins. Onboards a product person (PM or product owner, often non-technical) for any product - checks and guides installing the tools (git, Node/npm, Python, GitHub CLI, Vercel CLI), asks name, product(s), Jira project and board, GitHub account and NawyRE access, how they like to work (language, short or detailed, plain or technical), GitHub repos, Mixpanel, data access, product workspace site, announcement channels and Jira ticket defaults, with a recommended answer for each; checks the Jira, GitHub, Slack, Mixpanel, Vercel and Google Drive connectors; writes ~/.claude/nawy/config.json; creates the product workspace; ends with a guided tour and hands over to the design and dev setups when wanted. Use for "I'm new", "set me up", "onboard me", "install", "get started", to change a personal setting, or when another nawy-product-flow skill finds no config.
---

# Setup (product flow)

Plain words; you run every check yourself. Keep a visible checklist (✓ done, – skipped, ✗ needs them). Config formats:
`../../references/nawy-config.md` (shared keys) and `../../references/product-config.md` (this plugin's
`productFlow` block). Config already there → show it as a table, ask what to change, change only that. Never ask
again what `nawy-dev-flow:setup` already filled.

## 0. Say what this plugin is (one screen, before any check)

Does the product manager's paperwork and thinking with you: from an idea to a PRD and Jira stories, screen designs, plans and roadmaps, weekly and monthly reviews, data answers, announcements and demo videos, all in Nawy's look.

What it can do:
- Ideas, PRDs and user stories filed to Jira
- Screen designs and clickable prototypes
- Quarter plans, roadmaps, QBRs, standups and reviews
- Data questions, Mixpanel audits, release notes, demo videos, publishing to the product site

The three Nawy plugins (all from the `nawy` marketplace, one shared settings file):

| Plugin | For | Start with |
|---|---|---|
| `nawy-product-flow` | the product side: ideas, PRDs, stories to Jira, screen designs, reviews, roadmap, data, videos | `/nawy-product-flow:setup` |
| `nawy-dev-flow` | building in the real repos: your own running copy, a story to a PR for the tech lead, UAT, bug fixes | `/nawy-dev-flow:setup` |
| `nawy-design-flow` | one look without a designer: design system artifact, shared components, guardrails, page migration | `/nawy-design-flow:setup` |

Then say what setup will do (a few checks, one batch of questions, about 10 minutes) and start.

## 1. Tools (check first, install only on yes)

Run `git --version`, `node --version`, `python3 --version`, `gh --version`, `vercel --version` and show one table.
Only git, Python and gh are needed by everyone; Node only for the JavaScript video renderer or your own site; Vercel
CLI only for your own site. Missing → `references/install-guide.md` walks them through it, one tool at a time, with
what it is for in one line. Never install without a yes; anything needing their password they type themselves.
Then run Claude Code's built-in `doctor` skill (the person can also type `/doctor`): it checks Claude Code's own
install and settings (duplicate installs, a settings file that stopped loading, broken skills). Fix only on yes.

## 2. Questions (one message, numbered, recommended first)

1. Name and role (Product Owner / PM / other).
2. Product(s): **IMS** / E-realty / Listing / another (its name); several allowed, the first is the default.
3. Jira project and board: the known ones (IMS `IMS` 1197, E-realty `ER` 1365, Listing `NLP`) / another (look it up
   with `getVisibleJiraProjects` and show the list).
4. GitHub repos of the product (propose from the dev-flow profile or `gh repo list NawyRE --limit 200`) / none.
5. Mixpanel: project id and the 3–5 boards that matter / **none** (IMS has none).
6. Data: **"give me queries"** (I write Metabase SQL, you run it; recommended) / query directly (only if you
   already have a read-only connector or the dev-flow `db` skill) / no data access. Metabase address (no login).
7. Product workspace site: **join the shared one** (the owner's; you publish through a PR, the owner deploys) /
   deploy your own on Vercel (guided now: `references/install-guide.md`, "Own site").
8. Announcement channels: Slack channel(s) / user email / WhatsApp / in-app note (pick all that apply).
9. Jira ticket defaults: **due = creation + 7 days, ask me the release, ask me the epic, code reviewer = assignee**
   (recommended) / change one.
10. Shortcut prefix, e.g. initials `jd` → `/jd-story` (recommended) / none.
11. GitHub: your GitHub username, and whether it already sees the NawyRE organization (check with
    `gh auth status` and `gh api user/memberships/orgs`) / no account yet (create one with your Nawy email; ask the
    tech lead for NawyRE access, `nawy-dev-flow:access` has the message to send).
12. How you like answers: language **English** / Arabic / Franco-Arabic; **short and skimmable** / detailed;
    **plain words** / technical. Saved for every session (step 4).

## 3. Connectors

Check each with `../../references/connectors.md` and show the ✓/✗ table with the one-line fix. Jira is required; the
rest are optional and named by what they unlock (Slack → announcements and standups, Mixpanel → mixpanel-audit,
Drive → reading strategy decks). Save `you.jira` from the Atlassian user info.

## 4. Write and create

1. `mkdir -p ~/.claude/nawy`, read `config.json`, merge only this skill's keys (`you`, `products`, `jira` incl.
   `jira.defaults`, `root`, `productWorkspaces.<product>`, `site`, `productFlow.<product>`, `prefix`, `github`,
   `you.prefs`), keep everything else.
   Never replace the file. Show the result.
2. Create the workspace (`../../references/workspace-layout.md`) with `mkdir -p`, keep what is there; write its
   `AGENTS.md` only if missing (what goes where, "design: Nawy style, Poppins, compact", "never deploy, never merge;
   shared things go through a PR").
3. Shortcuts (if a prefix): `~/.claude/commands/<prefix>-<skill>.md` for story, standup, review, publish, help, each a
   `description` line and `Use the nawy-product-flow:<skill> skill with: $ARGUMENTS`. Create only missing ones.
4. Answer preferences, on yes: add (or update) one short block to `~/.claude/CLAUDE.md`, never touching the rest:
   `## How I like answers (nawy setup)` with three lines (language, short or detailed, plain or technical). That file
   is read by every Claude session, so all skills follow it.
5. Recommended plugins: `impeccable@nawy`, `ponytail@nawy`, `mattpocock-skills@nawy`; on yes, `claude plugin install`.

## 5. Guided tour (5 minutes)

1. Show the `help` menu (the `help` skill).
2. Try one thing live with their own product, their pick: **a standup brief** (read-only, safe) / a story from a
   screenshot / the roadmap from Jira.
3. Say where outputs go, that nothing reaches Jira, Slack or the site without their yes, and that "help <topic>" works
   any time.
4. Hand over, one question: will they also **build in the repos** → `nawy-dev-flow:setup` (repos, worktrees,
   database, machine tools like Yarn, Docker, MySQL); **own a product's look** → `nawy-design-flow:setup`. Install the
   plugin first if missing (`claude plugin install <name>@nawy`). Both reuse everything saved here.
5. Where help lives: `/nawy-product-flow:help` (start here), `/nawy-dev-flow:help`, `/nawy-design-flow:help`, and the
   guide with every skill: https://nawy-product-plugins.vercel.app
