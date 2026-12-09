# nawy-dev-flow 2.1.0: skills

For Nawy PMs and product owners who build in the real repos, from a blank Mac to a PR. Every skill reads
`~/.claude/nawy/config.json` and the product's `dev-flow.json` (run `setup` first) and writes outputs to
`<product>/product-workspace/outputs/<type>/` (`plugins/nawy-dev-flow/references/workspace-layout.md`). Work always
ends in a PR; nothing is merged, pushed to testing/staging/main/prod, or migrated outside the laptop, and nothing
reaches GitHub, Jira or Slack without your yes.

Status: **ready** = proven in use · **new-untested** = written in 2.1.0, not yet run end to end · **needs owner
input** = works, but a fact or decision from the owner would make it right.

| Skill | What it does | Step by step | Status |
|---|---|---|---|
| `setup` | Blank Mac → repos running, for any product | 1. Machine check, guided installs on yes 2. GitHub sign-in 3. Questions: product, Jira, repos (discovered), per-repo base/PR branch/reviewer, DB, prefix, Jira defaults 4. Folders + clones 5. Access, Jira statuses, DB 6. Writes config, dev-flow.json, CLAUDE.md, shortcuts 7. Test run + guided tour | new-untested (rewritten) |
| `access` | Every access, step by step | 1. Checklist of what's done (machine-check + read-only checks) 2. GitHub org + `/repo-access` 3. AWS user/role (only if needed) 4. VPN `/add-vpn-user` + OpenVPN 5. SSH key + `/ssh-info` 6. `/db-access` (7 days) + `.env` | needs owner input (SRE group name, SSH-key command, AWS refresh) |
| `workspace` | One folder layout; tidy duplicates | 1. Creates `<root>/<product>/{repos,product-workspace/outputs/<type>}` 2. AGENTS.md per folder 3. `where <type>` answers 4. Tidy: lists versions/misplaced/empty 5. Merges/moves/trashes only on yes | new-untested |
| `start` | Story → its own running copy | 1. Reads or drafts the story (Jira defaults, on yes) 2. Branch from each repo's base 3. Worktree copies + ports + .env 4. Tunnels/local DB, guards 5. Apps up, data proven 6. Conventions loaded | ready (per-repo branches from config) |
| `end` | Copy → PRs for the reviewer | 1. Commits + checks 2. `review` skill 3. Completes the story 4. Summary, waits for yes 5. PR per repo into its PR branch, its reviewer or none 6. Story → Code Review, reviewer DM, copies removed | ready (now calls `review`) |
| `review` | Review + verification before a PR | 1. Scope vs story 2. Conventions checklist 3. /code-review, mattpocock code-review, /simplify, ponytail-review, /security-review when relevant 4. Checks + app + acceptance walk 5. Verdict | new-untested |
| `conventions` | Repo rules as a checklist | 1. AGENTS/CLAUDE.md 2. Rule files, CODE-STANDARDS 3. Lint/format config 4. Closest feature 5. Design system → 6-line checklist | ready |
| `db` | Local DB copy or read-only tunnel | 1. Rules (read-only staging, never probe tunnels) 2. Local copy or tunnel 3. Switch a copy 4. SELECT for UAT 5. Migrations local only, on the owner's yes | ready (access moved to `access`) |
| `uat-start` | UAT of stories on staging | 1. Access check 2. Pick stories 3. Read-only code copies 4. Deployed? 5. Test plan → yes 6. Test, report 7. File approved bugs | ready |
| `release-check` | Released stories verified on production | 1. Pick released stories 2. Check plan → yes 3. Browser checks, read-only 4. Report 5. Done or Production Bug on yes | new, untested |
| `uat-end` | Close a UAT session | 1. Pass / return each story on yes 2. Comment results 3. Remove copies | ready |
| `bug-scan` | Find bugs in a feature or stories | 1. Scope + local or staging 2. Plan → yes 3. Screens, calls, data 4. Report saved to `outputs/bugs/` 5. Jira bugs on yes, linked, prod/non-prod label | new-untested |
| `bug-fix` | Reported bug → PR | 1. Read bugs, group 2. Copy via `start` 3. `diagnose` root cause 4. Test-first fix on yes 5. Ticket → code review, PR via `end` | new-untested |
| `diagnose` | Root cause before a fix | 1. Pin it down 2. Reproduce 3. Trace to file:line 4. Diagnosis with options 5. Hand over | ready |
| `architecture` | Map a module, plan small refactor PRs | 1. Map + one traced flow 2. Diagnose (codebase-design) 3. Ladder of small PRs 4. Saved; steps go through start/end | new-untested |
| `health` | Repo health report | 1. Architecture candidates 2. Likely bugs in hot files 3. Dead code (knip) 4. Report + "do next" | ready |
| `ai-audit` | Where AI is used, cost, better options | 1. Find calls/prompts/embeddings 2. Cost from live prices 3. Smells 4. Cheaper/newer models (live) 5. Opportunities 6. Report | new-untested |
| `improve-flow` | Lessons → a PR to this repo | 1. Name the lesson 2. Find the file 3. Smallest edit + version bump + changelog 4. validate.sh 5. PR on yes; owner merges | new-untested |
| `help` | Menu of everything | 1. Table of skills with example phrases 2. Points to the topics | new-untested |
| `help-dev` | How start → build → end works | 1. Diagram 2. Four steps 3. Example phrases | new-untested |
| `help-pr` | How the PR is opened | 1. Target branch 2. Reviewer 3. What it contains 4. After the PR | new-untested |
| `help-access` | Access on one page | 1. Table: what, why, where, how long 2. Expired fixes | new-untested |
| `help-claude` | 20 Claude Code commands and habits | 1. Cheat sheet 2. Habits | new-untested |

Scripts (in `plugins/nawy-dev-flow/scripts/`): `dev-flow.mjs` (copies, tunnels, doctor, read-only SQL),
`machine-check.sh` (read-only tools and access check), `guard.mjs` (safety hook), `ims-cron-locks.sh` (IMS start
guard). Each has `--help` or a usage header.
