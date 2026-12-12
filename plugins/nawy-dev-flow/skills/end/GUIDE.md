---
title: Ship as a PR
category: Build
who: PM
---
## What it does
Finishes the work in a copy and sends it for review. It runs the repo's checks and a full review, completes the Jira story, then, after your yes, pushes the branch and opens one small pull request (PR, a request for the owners to take your change) per repo, moves the story to Code Review and messages the reviewer.
## Use it when
- The story works in your copy and you want it reviewed
- You were told "open the PR" or "send it for review"
- You fixed review comments and want the PR description refreshed
## Say
- "/nawy-dev-flow:end filters"
- "Ship it"
- "Open the PRs for my filters work"
## What you get
- A summary to approve before anything leaves your laptop
- One PR per repo on GitHub, into that repo's own PR branch, with test steps for the tester
- The Jira story completed and moved to Code Review; a Slack DM to the reviewer
- The copies removed (the branch stays, so you can resume)
## Example
```text
You: /nawy-dev-flow:end filters

Claude: Review: ready ✓ (checks ✓ · app ✓ · acceptance 4/4 ✓)
Before anything leaves your computer:
| Repo     | Branch                 | PR into | Reviewer   |
| backend  | IMS-2561-Unit-Filters  | staging | lead-login |
| frontend | IMS-2561-Unit-Filters  | staging | lead-login |
Story IMS-2561 → Code Review · Slack DM to the reviewer
Go ahead? (yes / change something)

You: yes
Claude: PRs: nawy-inventory-backend#812, nawy-inventory-frontend#1430 (linked to each other)
Story → Code Review ✓ · reviewer messaged ✓ · copies removed, branch kept
```
## Steps
1. Lists what changed in each copy against its base branch.
2. Commits leftovers, runs the repo checks and the `review` skill; fixes what is real.
3. Completes the Jira story from what was really built; takes screenshots of changed screens.
4. Shows one summary and waits for your yes.
5. Pushes, opens the PRs, links them, moves the story, messages the reviewer.
6. Removes the copies and reports the links.
## Good to know
- Never merges, approves, force-pushes or pushes to staging, testing, main or prod.
- Conflicts with the PR branch are listed for the reviewer, never resolved by merging it in.
- Over ~400 changed lines in a repo → it offers to split into smaller PRs.
- How the PR looks and where it goes → `help-pr`.
- Optional: to let Claude answer the tech lead's comments and fix failed checks while you wait, keep the copy, open
  a session in it and type `/steward`. It never merges; product questions in comments still come to you.
