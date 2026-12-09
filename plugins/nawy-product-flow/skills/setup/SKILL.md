---
name: setup
description: Onboards a Nawy product person (PM or product owner) to the product side in about 10 minutes - asks name, product(s), Jira project and board, shortcut prefix, product workspace site (default the owner's), GitHub account, reviewer and demo-video renderer with a recommended default for each; writes ~/.claude/nawy/config.json; creates their product workspace folder; checks the Atlassian, Slack and GitHub connections; installs the recommended plugins. Run this first for anyone new ("I'm new", "set me up", "onboard me"), right after installing nawy-product-flow; it offers nawy-dev-flow:setup at the end for people who will build in the repos. Also to change a personal setting (name, product, reviewer, prefix, site, renderer) or when another nawy-product-flow skill finds no config. Not for repos, worktrees, tunnels or databases (nawy-dev-flow:setup).
---

# Setup (product flow)

Plain words, every check done by you, one batch of questions. Keep a checklist (✓ → –). Config format:
`../../references/nawy-config.md`. Already there → show it as a table, ask what to change, change only that.
`nawy-dev-flow` setup may have filled part of it: never ask again what is already there.

## 1. Questions (one message, multiple choice, recommended first)

1. Your name and role (Product Owner / PM / other).
2. Product(s): **IMS** / E-realty / Listing / several.
3. Jira: the product's project and board (IMS `IMS` 1197, E-realty `ER` 1365, Listing `NLP`) — recommended — / other.
4. Shortcut prefix for personal commands, e.g. initials `jd` → `/jd-story`, `/jd-standup` (recommended) / none.
5. Product workspace site: **the owner's** `https://ims-product-workspace.vercel.app` (recommended; you publish there
   through the owner) / another URL.
6. Where your product outputs live (stories, specs, designs, reviews): **`~/dev/product-workspace`** / another folder.
7. Demo videos: **Swift** (Mac, usually nothing to install) / JavaScript (any computer, Node + ~100 MB once).

## 2. Connections and tools

1. Atlassian connector: its user-info tool → save `you.jira`. Not connected → walk them through Claude's connector
   settings. Required.
2. Slack connector (optional): for review messages and standup sharing.
3. GitHub: `gh auth status`; several accounts → the one that sees NawyRE
   (`GH_TOKEN=$(gh auth token --user <login>) gh repo view NawyRE/nawy-inventory-frontend --json name`) → `github.account`.
   Missing → `brew install gh`, they run `gh auth login`.
4. `python3 --version` (site builds), `node --version` (only for the JavaScript video renderer).
5. Recommended plugins (from this marketplace): `claude plugin install impeccable@nawy` (design quality),
   `ponytail@nawy`, `mattpocock-skills@nawy`; offer `nawy-dev-flow@nawy` if they will build in the repos.

## 3. Reviewer and people

Who reviews their stories' code (IMS: Mazen): `lookupJiraAccountId`, Slack user when connected → `reviewer.<product>`.

## 4. Write and create

1. `mkdir -p ~/.claude/nawy`, then merge into `config.json`: read it, change only this skill's keys, keep the rest
   (the dev setup's `workspaces`, `db`, …). Never replace the file. Show the result.
2. Create the product workspace (`mkdir -p`, keeps what is there):
   `<productWorkspace>/{outputs/stories,outputs/briefs,ideation,specs,designs,reviews,roadmap}`, and an `AGENTS.md`
   only if missing: what goes where, the design style (`../../references/design-style.md`, one line), "never deploy,
   never merge; everything shared goes through a PR the owner reviews".
3. Shortcuts, when they chose a prefix: `~/.claude/commands/<prefix>-story.md`, `-standup.md`, `-review.md`,
   `-publish.md`, each a `description` line and `Use the nawy-product-flow:<skill> skill with: $ARGUMENTS`. Create only
   the missing ones; never overwrite one.
4. Video check: render a card-only clip with the `demo-video` skill
   (`{"intro": {"kicker": "<product>", "title": "Your demo videos work"}, "scenes": []}`) to the scratchpad.

## 5. Hand over

The skills in one table (setup, story, ideate, prd, design, review, standup, monthly-review, qbr, roadmap,
demo-video, publish), their shortcuts, where outputs go, and the first thing to try: "write a story from these
screenshots". Will they build in the repos? → offer `nawy-dev-flow:setup` next (install `nawy-dev-flow@nawy` first if
missing).
