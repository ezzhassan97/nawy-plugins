---
name: setup
description: Sets a Nawy product person up to build in a product's real repos, from a blank Mac or Windows PC - detects which, checks the machine and installs what is missing with their OK (Homebrew, git, Node, Yarn, Python, gh, jq, OpenVPN, Docker, MySQL client and Redis only if needed), asks repos (discovered), each repo's base and PR branch, reviewer, local database or staging tunnel and dev Jira defaults; reuses what nawy-product-flow:setup already saved; creates the folder layout, clones the repos, walks through access, writes ~/.claude/nawy/config.json and dev-flow.json, proves it with a test run. Use for "set me up to build", "I want to code", "clone the repos", to change a dev setting (repos, branches, reviewer, database), or when another nawy-dev-flow skill finds no config. Someone brand new ("I'm new") starts at nawy-product-flow:setup, which hands over here.
---

# Setup (dev flow)

Goal: they say `/nawy-dev-flow:start filters <KEY>-1234`, get their own running copy of every repo with data, and
`/nawy-dev-flow:end filters` opens the PRs. Plain words; do every check yourself; one batch of questions per step,
multiple choice with the recommended answer first. Keep a checklist in the chat (✓ → –).

Files: `~/.claude/nawy/config.json` (format `../../references/nawy-config.md`, plus the 2.1 keys in
`../../references/workspace-layout.md`), `<workspace>/dev-flow.json` (format `../../references/dev-flow-json.md`), the
built-in profiles `../../profiles/<product>.json` (IMS, E-realty). Any other product works too: discover it (step 3).

**Already set up?** Config exists → show it as a short table, ask what to change, change only that (merge, never
overwrite), refresh `<workspace>/scripts/` from `../../scripts/` when they differ, rerun `node scripts/dev-flow.mjs
doctor`. Never ask again what the config holds (the product setup may have filled name, products, prefix, GitHub
account, reviewer).

**Never** read secrets into the chat (no `cat .env`, tokens, passwords; key names only: `sed -n 's/=.*//p' .env`).

## 0. Say what this plugin is (one screen, before any check)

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

Then say what setup will do (a few checks, one batch of questions, about 10 minutes) and start.

## 1. The machine

`sh ../../scripts/machine-check.sh` (its first line says the OS: `mac` or `windows`), then for each `missing` say in
one line what it is and ask before installing, with that OS's command from `../../references/os.md` (the only place
the Mac and Windows commands differ; everything after this step is the same on both). Installers that ask for the
computer's password or an admin "Yes" are run by the person, never typed here.
- **The installer**: Homebrew on a Mac, `winget` on Windows.
- **git** (keeps code history; on Windows it brings Git Bash, which Claude Code needs).
- **Node.js** 18+ with npm (runs the apps). **Python 3** (some repos).
- **gh** (talks to GitHub). **jq** (reads JSON).
- **Yarn** (installs packages in repos that use it, IMS included): `corepack enable` (comes with Node).
- Only when the database choice needs them: a local **MySQL** and **Redis** (Mac: Homebrew; Windows: Docker
  containers, so Docker too).
- **OpenVPN Connect** (non-prod network), only if the product needs the VPN.
- **Docker** (containers): only if a repo needs `docker-compose*.yml` to run locally, or on Windows for the local
  databases. **AWS CLI**: only if the access step says so.
- Recommended plugins: `claude plugin install ponytail@nawy`, `mattpocock-skills@nawy`, `impeccable@nawy` (and
  `nawy-product-flow@nawy` if missing); they load next session. Save them in `thirdParty`.

## 2. GitHub sign-in

`gh auth status`. Not signed in → they run `gh auth login` (GitHub.com, HTTPS, browser). Several accounts → the one
that sees NawyRE (`GH_TOKEN=$(gh auth token --user <login>) gh api orgs/NawyRE --jq .login`). Not a member → the
`access` skill, GitHub step. Then `gh auth setup-git`; save `github.account`. From now on every git/gh command that
talks to GitHub runs with `export GH_TOKEN=$(gh auth token --user <account>)` in the same shell; never `gh auth switch`.

## 3. Questions (one message)

1. Name and role (if not in config).
2. Product: **IMS** / E-realty / Listing / another (type its name). E-realty work is ER tickets only.
3. Jira project and board: list them (Atlassian connector `getVisibleJiraProjects`) with the profile's first (IMS
   `IMS` 1197, E-realty `ER` 1365). Connector not connected → walk them through connecting it first.
4. Repos: the profile's list, else discovered: `gh repo list NawyRE --limit 400 --json name,description,pushedAt`
   filtered by the product's words, most recently pushed first. They tick which to clone (`onDemand` ones only when
   the work needs them).
5. Per repo, one table to confirm (detect first, ask only what is unclear):
   - **base** (new branches start here): the default branch (`gh repo view <r> --json defaultBranchRef`), usually `main`;
   - **PR branch** (PRs open into it): the most common `baseRefName` of PRs merged in 60 days (`gh pr list --repo <r>
     --state merged --limit 50 --json baseRefName,mergedBy`) next to the profile's. Today: IMS frontend/backend →
     `staging` (`testing` is reserved for the Postgres migration), ims-ai → `testing`, E-realty → `test`. Never
     `main`/`prod` unless that repo's leads say so;
   - **reviewer**: who merged most of those PRs, the profile's, another login, or **none** (`[]`: the PR opens
     without a reviewer and no review message is sent).
6. Database for local work: **a local copy** (safe to experiment, needed for schema changes) / a read-only tunnel to
   staging / decide later.
7. Command prefix, e.g. initials `jd` → `/jd-start`, `/jd-end` (recommended) / none.
8. Jira defaults when the flow creates a ticket: due date **creation + 7 days** / other; release **ask each time** /
   a fixed one; epic **ask each time** / a fixed one / none.
9. Root folder: **`~/nawy`** (recommended; the layout in `workspace-layout.md`) / keep an existing folder.

## 4. Folders and repos

1. The `workspace` skill creates `<root>/<product>/{repos,product-workspace/outputs}` and the AGENTS.md files;
   `<workspace>` below = `<root>/<product>/repos` (the dev workspace).
2. `git clone https://github.com/<org/repo>.git <workspace>/<clone>` per chosen repo.
3. Per repo, fill what the profile leaves open by reading the code, then confirm in one table: install (from the
   lockfile), start, port, the env keys that point at the other repos (`.env.example`, `grep -r "process.env.*PORT"`),
   checks (lint, type-check, build, test scripts that exist), health route, preview (anything with pages).
4. Install each main clone once.

## 5. Access, Jira, database

1. **Access**: the `access` skill's checklist for this product (`.env` files, VPN, SSH key, DB user). No test run
   without the `.env` files.
2. **Jira**: user-info → `you.jira`. Statuses: read a recent story's transitions; map `start`, `review`, `uat`,
   `passed`, `returned`; confirm in a table. Fields: the Code Reviewer and Development ids the project's stories carry
   (Nawy: `customfield_10095`, `customfield_10000`). Reviewer's Jira id (`lookupJiraAccountId`) and Slack user
   (`slack_search_users`) → `reviewer.<product>`.
3. **Database**: two lines on the choice, then the `db` skill (`../db/SKILL.md`). Copy the profile's start guards
   (IMS: `../../scripts/ims-cron-locks.sh`) into `<workspace>/scripts/`.

## 6. Write it all

1. `~/.claude/nawy/config.json` (`mkdir -p ~/.claude/nawy`; merge): `root`, `products`, `workspaces.<product>`,
   `productWorkspaces.<product>`, `jira.projects/boards/defaults`, `reviewer.<product>`, `db`, `prefix`, `thirdParty`.
2. `<workspace>/scripts/` ← `../../scripts/dev-flow.mjs` (and the guards).
3. `<workspace>/dev-flow.json`: the profile (or the discovered facts) merged with the answers; **every repo gets its own
   `base`, `pr` and `reviewers`**. Drop the profile's `_about`, `flow`, `notes`, `stack`, `databases`, `access`;
   keep `rules`. Show it.
4. `<workspace>/.claude/settings.json` (merge): the hook that keeps UAT copies read-only:
   ```json
   { "hooks": { "PreToolUse": [ { "matcher": "Edit|Write|NotebookEdit", "hooks": [ { "type": "command",
     "command": "jq -r '.tool_input.file_path // .tool_input.notebook_path // \"\"' | grep -q '/\\.worktrees/uat-' && { echo 'UAT copies (.worktrees/uat-*) are read-only: UAT never changes code.' >&2; exit 2; } || exit 0" } ] } ] } }
   ```
5. `<workspace>/CLAUDE.md` (create, or update only its nawy section): product, repos table with base → PR branch and
   reviewer, the commands, and the safety rules below.
6. Shortcuts with a prefix, in `~/.claude/commands/`: `<prefix>-start.md`, `-end.md`, `-uat.md`, `-dev-help.md` (the product setup owns `-help`), each a
   `description` line and `Use the nawy-dev-flow:<skill> skill with: $ARGUMENTS`. Only missing ones; never overwrite.
7. No built-in profile for this product → offer the `improve-flow` skill to contribute it as `profiles/<product>.json`.

Safety rules (CLAUDE.md and `rules`): never merge or approve a PR; never push to a protected branch; every piece of
work ends in a PR; never merge the PR branch into a feature branch; a schema change → ask the owner first, migrations
on the local database only; never touch deployed things; never commit `.env` or secrets; read the repo's rules first
(`conventions`).

## 7. Test run

1. `cd <workspace> && node scripts/dev-flow.mjs doctor` → fix every ✗ (most map to the `access` skill).
2. Before the first start, review the `.env` files and access against the code instead of meeting them one crash at a
   time (key names and hosts only): every key the code reads at startup (its env/config class) is set and not
   commented out, including keys added after this `.env` was made (`git log -S <KEY>`); URLs have no trailing `/` when
   the code appends a path; SDK calls at boot (S3, SQS, Cognito) have credentials, e.g. `AWS_PROFILE` on a read-only
   role in that environment's account; the DB user can read what the copy needs (`db` skill, Option A).
3. `node scripts/dev-flow.mjs start setup-check setup-check`, start the apps as `start` step 3 does, prove data flows
   (a list page calling the local backend with 200s). Then `node scripts/dev-flow.mjs end setup-check` and
   `git -C <clone> branch -D setup-check` in each clone.

## 8. Guided tour (5 minutes, then stop)

1. Where things are: a tree of `<root>/<product>/` (`repos/` with the clones and `.worktrees/`,
   `product-workspace/outputs/`) and the config file.
2. The loop, as a tiny diagram: `start` → build with Claude → `end` (review, checks) → PR → reviewer merges.
3. Try it in words: "what would `/nawy-dev-flow:start` do for a story?" — explain, don't run.
4. Where help lives: `/nawy-dev-flow:help` (menu), `help-dev`, `help-pr`, `help-access`, `help-claude`.
5. What they still owe: `.env` values, an access approval, the DB user (expires in 7 days: `access` → expired).
