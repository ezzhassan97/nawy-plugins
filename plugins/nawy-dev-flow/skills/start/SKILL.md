---
name: start
description: Starts or resumes a piece of product work in Nawy's real repos, run as /nawy-dev-flow:start with a folder name and a story (a Jira key like IMS-1234 or ER-512, a full branch, or title words). Files or reads the Jira story, names the branch after it, gives the work its own worktree copy of every repo on free ports from the latest base branch, opens the tunnels or local database, starts the apps and proves data flows before saying ready, then loads the repo's conventions. Use when the user says "start work on IMS-1234", starts, resumes or switches to a feature, fix or story, or asks for a branch, worktree or copy to work in. Not for only writing a story (nawy-product-flow:story).
argument-hint: <folder> <story or title>
---

# Start <folder> <story>

Settings: `~/.claude/nawy/config.json` → the product's workspace (`workspaces.<product>`; ask which product if they
have several and the story key doesn't say) → `<workspace>/dev-flow.json` (format:
`../../references/dev-flow-json.md`). None → run the `setup` skill first. Plugin updated (`cmp -s ../../scripts/dev-flow.mjs <workspace>/scripts/dev-flow.mjs`
differs) → copy the plugin's `scripts/*` over the workspace's and say so. Run every command from the workspace;
follow `rules` in dev-flow.json throughout.

Branches and reviewers come only from `dev-flow.json`, per repo: `repos[].base` (cut from), `repos[].pr` (the PR
goes into), `repos[].reviewers`; `branches.*` / `review.github` are the fallback. Never assume a product's flow (no
"IMS goes to staging" here): a repo with neither → ask once and offer to save it with the `setup` skill.

`<folder>`: short kebab-case label for the copies (`filters` → `.worktrees/filters-frontend`, `-backend`).
`<story>`: a key (`IMS-1234`), a full branch (`IMS-1234-New-Filters`) or title words (`New-Filters`). Missing either →
ask once, suggesting a folder from the words. E-realty: an ER ticket is required.

## 1. The story and the branch

Pattern `branches.pattern` (default `{KEY}-{n}-{Title-Words}`).
1. A key → read the story (`getJiraIssue`). Fill what `../../references/story.md` sets at creation and is missing;
   still before `jira.statuses.start` → move it there. Branch = key + title hyphenated, unless one for that key exists
   (`git -C <clone> branch -a --list '*<KEY>-<n>-*'`): use it.
2. Title words → look for work already started (`git -C <clone> branch -a --list '*<Title-Words>'`). Found → use it.
3. Nothing → draft the story as `../../references/story.md` says (from what the user said; due date, release and
   epic from `jira.defaults`), show it, and create it in Jira only on their yes. Branch
   `<KEY>-<n>-<Title-Words>`.
4. The user says there is no story (an experiment, IMS only) → their kebab-case branch name.

## 2. The copies

One shell: `export GH_TOKEN=$(gh auth token --user <github.account>)` then
`node scripts/dev-flow.mjs start <folder> <branch>`. It ends other copies whose PRs are all merged (say which), reuses
or creates `.worktrees/<folder>-<repo>` on the branch (new branches from the latest `origin/<base>`, never touching
the main clones), installs, copies `.env` files with the copy's own ports, adds preview buttons to
`.claude/launch.json`, opens the tunnels (VPN fallback), checks the local database and runs the `startGuards`
(IMS: cron locks). A guard FAILED → don't start that backend until it passes. Script stops → tell the user plainly
and suggest the fix.

## 3. Start the apps and prove the data flows, before reporting

Never say "ready" until all pass:
1. **Database**: the `db` skill's Check section. Never test a tunnel by connecting through it (`node scripts/dev-flow.mjs port <port>`
   only). FAILED tunnel → `node scripts/dev-flow.mjs tunnels` once more; still failing → ask them to connect the VPN.
2. **Backends**: port already listening → skip. Else start in the background (`run_in_background`) with the printed
   command, log to the scratchpad, wait for the port or an error, then `curl localhost:<port><health>` → 200.
3. **Frontends**: `preview_start` `<folder>-<repo>`. IMS sign-in: Cognito only returns to port 9000 → sign in once on
   the main clone's `frontend` preview (9000), stop it, start the copy again.
4. **Data**: open a list page, `read_network_requests` → calls to `localhost:<backend port>` return 200.
5. Mobile (E-realty `nawy-suite-mobile`): only when the work needs it, in the iOS simulator.

A check still failing after one fix attempt → report ✓/✗ per check with the next step (`access`, `db`), not "ready".

## 4. Report, then work there

A few lines: story link, branch (new / resumed), per repo `base → PR branch · reviewer` (from dev-flow.json), copies
pruned, folders and addresses, **which database the backend uses (local or staging)**, checks: database ✓ backend ✓
frontend ✓ data ✓. Say it again when it changes. Missing access on the way (403 on clone, expired DB password, VPN)
→ the `access` skill.

Before writing any code: run the `conventions` skill for each repo the work touches.

How to build (name the skills, don't paste them):
- open questions in a bigger story → `/grill-with-docs` then `/to-spec` (mattpocock-skills) before code;
- the repo has tests → `/tdd`; a bug → the `diagnose` skill;
- UI → the repo's own components and design system; `/impeccable polish` at the end;
- always the smallest change that works (`ponytail` when installed): reuse what the repo has.

For the rest of the session:
- work only in `.worktrees/<folder>-<repo>`; never switch a main clone's branch;
- commits `<KEY>-<n>: <what changed>`; small, focused commits; one story per branch, small PRs;
- keep changes local to the feature; say when shared code must change;
- schema change → say exactly what and get the owner's yes first; then the `db` skill's migration steps (local only).
  No `migrations` in dev-flow.json → stop: the tech lead writes it;
- never deploy, never touch servers, env vars or data on staging/prod;
- explain in plain words: the user is a product person.

Done → `/nawy-dev-flow:end <folder>`.
