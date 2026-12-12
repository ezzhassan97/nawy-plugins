---
name: standup
description: Prepares a daily standup brief or daily report for a Nawy product (IMS, E-realty or Listing) - what moved per person since the last standup, blockers, PRs waiting for review or getting old, what shipped - from Jira and GitHub, read-only, as a one-screen Markdown file in the product workspace. Use when someone asks for the standup, a standup brief, daily report, "what did the squad do yesterday", "what moved", "who is blocked", "which PRs are waiting", or today's squad status. Not for the weekly review (review), the monthly review or QBR.
argument-hint: "[product]"
---

# Standup brief

**Today, for the squad**: who moved what since the last standup, who is blocked, which PRs wait. Not a management
output: that is `weekly-review` (weekly deck), `monthly-review` or `qbr`.

Read-only: never moves, comments on or creates Jira issues; never comments on, approves or merges PRs; never sends the
brief anywhere without a yes. Product: named, else the config's first.

| Product | Jira | Repos (NawyRE) |
|---|---|---|
| IMS | `IMS`, board 1197 | nawy-inventory-backend, nawy-inventory-frontend (work PRs → `staging`) |
| E-realty | `ER`, board 1365 | erealty-backend, 3d-model-building (work → `test`), nawy-suite-mobile (only PRs naming an ER key) |
| Listing | `NLP` (shared; filter to the squad if named) | nawy-listing-backend (work → `staging`, release → `prod`) |

## Steps

1. **Window**: since the previous working day's standup. Nawy week is Sun–Thu (Sunday → back to Thursday morning).
2. **Jira** (`../../references/jira.md` for the connector): `project = <KEY> AND status CHANGED DURING (<start>, now())`
   → per person: from → to, finished, in progress now. Jira not reachable → say so and stop.
3. **Blockers**: On-hold, Returned for Fix, Re-Open; Code Review > 2 days; In Progress with no update for 3+ days.
4. **PRs**, in one shell with `export GH_TOKEN=$(gh auth token --user <github.account>)`:
   `gh pr list --repo NawyRE/<repo> --state open --json number,title,author,createdAt,isDraft,reviewDecision,baseRefName`;
   flag non-draft PRs older than 2 days; PRs merged since the window started; merged into the prod branch = a release.
   GitHub fails (sandbox/TLS) → one line saying so, go on with Jira.
5. **Write** `<workspace>/outputs/standups/<YYYY-MM-DD>-<product>.md` (`../../references/workspace-layout.md`),
   then show it. It is for the squad and the PM; anything forwarded to management follows
   `../../references/management-rules.md` (no per-person counts, no keys).

## Format (one screen)

- Title with the date, then **Ask about**: at most 3 bullets, the most useful questions for today.
- Table: Person | Moved since last standup | In progress now | Blocked / waiting.
- **PRs waiting**: Repo | PR | Author | Age | Review state.
- **Shipped**: one line; only what was Released or merged to the prod branch ("Ready for Deployment" is not shipped).
- Issue keys as links (`https://nawy.atlassian.net/browse/<KEY>-<n>`). Names from Jira; no emails or phone numbers.

Want it every morning? Offer a scheduled task that runs this skill (Sun–Thu, 30 min before standup, the time they
pick): with Claude Code's built-in `schedule` skill (`/schedule`), or in the desktop app's Scheduled tasks. Create it
only on yes, and say how to pause or delete it.
