---
name: setup
description: Onboards a Nawy product person (PM or product owner) to building in the product's real repos with Claude, in about 30 minutes. Asks name, product (IMS or E-realty), Jira project, GitHub account, shortcut prefix, reviewer, local database or staging tunnel, product workspace site; writes ~/.claude/nawy/config.json; checks and installs git, node, gh and the VPN; installs the recommended plugins (ponytail, mattpocock-skills, impeccable); clones the repos from the product's profile and proves it all with a test run. Use when someone will build in the repos: "set up my dev environment", "clone the repos", "set me up to code", after nawy-product-flow:setup (a brand-new person with neither plugin set up starts there), to change a dev setting (repos, workspace folder, database, tunnels), or when another nawy-dev-flow skill finds no config.
---

# Setup (dev flow)

Goal: by the end they say `/nawy-dev-flow:start filters IMS-1234` and get their own running copy of every repo with
data, and `/nawy-dev-flow:end filters` opens the PRs. They are product people: talk plainly, do every check yourself,
ask only what you can't find out, one batch of questions per step. Keep a short checklist in the chat (✓ → –).

Settings: `~/.claude/nawy/config.json` (format: `../../references/nawy-config.md`) for the person, and
`<workspace>/dev-flow.json` (format: `../../references/dev-flow-json.md`) for each product's repos. Profiles with the
known facts per product: `../../profiles/<product>.json`.

**Already set up?** The config exists → show it as a short table, ask what to change, change only that, then rerun
`node scripts/dev-flow.mjs doctor` in the workspace. Also refresh `<workspace>/scripts/` from `../../scripts/` when the
files differ (a plugin update). Never ask again what the config already holds (the product setup may have filled
name, products, prefix, site, GitHub account, reviewer). Every write below merges into what exists; nothing is
overwritten wholesale.

**Never** read credential values into the chat (no `cat .env`, tokens, passwords); key names are fine
(`sed -n 's/=.*//p' .env`). Secrets are pasted by the person into a file you name, never into the chat.

## 1. Questions (one message, multiple choice, recommended first)

1. Your name and role.
2. Product: **IMS** (recommended if unsure) / E-realty / both. E-realty work is ER tickets only.
3. Jira project: the profile's (IMS → `IMS`, E-realty → `ER`) / another.
4. Shortcut prefix for your personal commands, e.g. your initials `jd` → `/jd-start`, `/jd-end` (recommended) / none.
5. Product workspace site: **the owner's** `https://ims-product-workspace.vercel.app` (recommended) / another URL.
6. Database for local work: **a local copy** (recommended: safe to experiment, needed for schema changes) / a
   read-only tunnel to staging / decide later.
7. Where the code lives: **`~/dev/<product>/`** (recommended) / another folder.

GitHub account and reviewer are found in steps 3 and 5 and confirmed there.

## 2. Tools

Check each, install what's missing with their OK (one line on what it is for):
- `git --version` (missing on a Mac → `xcode-select --install`);
- `node --version` ≥ 18 (`brew install node`, else the nodejs.org installer);
- `gh --version` (`brew install gh`);
- `jq --version` (macOS 15+ has it; else `brew install jq`);
- the VPN client the tech lead uses (OpenVPN Connect for Nawy non-prod) — only needed for staging data; ask them to
  get the profile from the SRE Bot / tech lead, never paste it here.
- Recommended plugins, from this marketplace:
  `claude plugin install ponytail@nawy`, `claude plugin install mattpocock-skills@nawy`,
  `claude plugin install impeccable@nawy` (run them, or give the lines to paste; they load next session). Note them in
  `thirdParty`. Also offer `nawy-product-flow@nawy` if not installed.

## 3. GitHub

1. `gh auth status`. Not signed in → they run `gh auth login` (GitHub.com, HTTPS, browser) themselves.
2. Several accounts → the one that sees NawyRE:
   `GH_TOKEN=$(gh auth token --user <login>) gh repo view NawyRE/<a repo from the profile> --json name`.
3. `gh auth setup-git`. Save `github.account`. From now on every git/gh command that talks to GitHub runs with
   `export GH_TOKEN=$(gh auth token --user <account>)` in the same shell; never `gh auth switch`.

## 4. Repos

From the profile's `repos`: confirm which to clone (all non-`onDemand` ones by default; `onDemand` ones only when
their work needs them). `git clone https://github.com/<github>.git <workspace>/<clone>`.
Per repo, fill what the profile leaves open by reading the code, then show one table to confirm: install (from the
lockfile), start, port and the env keys that point at the other repos (`.env.example`, `grep process.env.*PORT`),
checks (lint, type-check, build, test scripts that exist), health route, preview (anything with pages).
Then:
1. `.env` files: each repo needs its local one from the tech lead → saved by the person as `<workspace>/<clone>/.env`
   (give the exact path). Don't run the test run without them.
2. Install each main clone once.
3. Branches: check the profile against reality (`gh pr list --repo <r> --state merged --limit 30 --json baseRefName`);
   a repo whose PRs go elsewhere gets its own `pr`. Tell them what you changed.

## 5. Jira and reviewer

1. Atlassian connector: its user-info tool. Not connected → walk them through connecting it, then continue. Save their
   account id as `you.jira`.
2. Statuses: read a recent story's transitions; map `start`, `review`, `uat`, `passed`, `returned`; confirm in a table.
   Fields: Code Reviewer (`customfield_10095` on Nawy's site), Development (`customfield_10000`); keep the ids that the
   project's stories really carry.
3. Reviewer: the profile's (IMS: Mazen) → confirm; else list who merged PRs in the last 60 days
   (`gh pr list --state merged --json mergedBy`) and let them pick. Their Jira id (`lookupJiraAccountId`), their Slack
   user (`slack_search_users`, when the Slack connector is on). Save under `reviewer.<product>`.

## 6. Database

Explain the choice in two lines, then follow the `db` skill (`../db/SKILL.md`) to set it up: a local copy, or the
tunnel to staging with their SSH key and access from the SRE Bot. Copy the start guards' scripts (IMS:
`../../scripts/ims-cron-locks.sh`) into `<workspace>/scripts/`.

## 7. Write it all

1. `~/.claude/nawy/config.json`: create or merge (keep keys the product plugin wrote). `mkdir -p ~/.claude/nawy`.
2. `<workspace>/scripts/dev-flow.mjs` ← `../../scripts/dev-flow.mjs`.
3. `<workspace>/dev-flow.json`: the profile merged with the answers (drop the profile's `_about`, `flow`, `notes`,
   `stack`, `databases`; keep `rules` and the reviewer). Show it.
4. `<workspace>/.claude/settings.json` (merge): the hook that keeps UAT copies read-only:
   ```json
   { "hooks": { "PreToolUse": [ { "matcher": "Edit|Write|NotebookEdit", "hooks": [ { "type": "command",
     "command": "jq -r '.tool_input.file_path // .tool_input.notebook_path // \"\"' | grep -q '/\\.worktrees/uat-' && { echo 'UAT copies (.worktrees/uat-*) are read-only: UAT never changes code.' >&2; exit 2; } || exit 0" } ] } ] } }
   ```
5. `<workspace>/CLAUDE.md` (create, or update only the section this skill wrote): the product, the repos table, the branch flow (profile `flow`), the commands and the safety
   rules below. Short.
6. Shortcut commands, when they chose a prefix: one file each in `~/.claude/commands/`: `<prefix>-start.md`,
   `<prefix>-end.md`, `<prefix>-uat.md`, each two lines: a frontmatter `description` and
   `Use the nawy-dev-flow:<skill> skill with: $ARGUMENTS`. Create only the missing ones; never overwrite a file there
   (the person may have edited it). They call the skills by name, so plugin updates reach them.

Safety rules written into CLAUDE.md and `rules` (always on):
- never merge or approve a PR; never push to a protected branch; every piece of work ends in a PR for the reviewer;
- never merge the PR branch (staging/test) into a feature branch; conflicts are listed for the reviewer;
- a database schema change → stop and ask the owner first, every time; migrations run on the local database only;
- never touch deployed things (no deploys, no env changes on servers, no data scripts on staging/prod);
- never commit `.env` files or secrets;
- read the repo's own rules first (the `conventions` skill) and follow its patterns and design system.

## 8. Test run, then hand over

1. `cd <workspace> && node scripts/dev-flow.mjs doctor` → fix every ✗.
2. `node scripts/dev-flow.mjs start setup-check setup-check`, start the apps as the `start` skill step 3 does, prove
   data flows (a list page calling the local backend with 200s). Then `node scripts/dev-flow.mjs end setup-check` and
   `git -C <clone> branch -D setup-check` in each clone.
3. Hand over in a few lines: the commands (`start`, `end`, `uat-start`, `uat-end`, `health`, `diagnose`, `db`,
   `conventions`, and their shortcuts), where things are (config, workspace, dev-flow.json, CLAUDE.md), and what they
   still owe (`.env` files, SSH key access, DB user).
