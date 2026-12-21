---
name: end
description: Finishes a piece of work started with the start skill, run as /nawy-dev-flow:end with the folder name. Runs the repo checks and the review skill (conventions, code review, verification), completes the Jira story from what was built, takes screenshots, pushes the branches, opens one small PR per repo into that repo's own PR branch from dev-flow.json with only that repo's reviewer (or none), written for the tester and the tech lead (story link, what changed, screenshots, test steps), links the PRs, moves the story to review, messages the reviewer, then removes the copies. Never merges. Use when the user says the work is done, ship it, push it, open the PR(s) or send it for review. Not for putting a page on the product workspace site (nawy-product-flow:publish).
argument-hint: <folder>
---

# End <folder>

Settings: as in the `start` skill (config → workspace → `dev-flow.json`). Run from the workspace; follow `rules`.

Before anything leaves this computer (step 4 on), show one short summary: per repo the branch → PR branch and
reviewers, the story's move, the Slack message. Push, open PRs and message only on their yes; a no or a change →
adjust and show it again; nothing leaves and the copies stay. **Never** merge, approve, push to a protected branch
(`branches.protected`), force-push (`--force`), resolve conflicts with the PR branch, deploy or run a migration
outside local. Every GitHub command: `export GH_TOKEN=$(gh auth token --user <github.account>)` in the same shell.

## Testing first (`branches.test` set)

Two rounds. **`end <folder>`** (default): steps 1–3, push, then merge each repo's branch straight into `branches.test`
(no PR), migration repo first, in a merge commit only that branch gets: `git fetch origin <test>`;
`git merge-tree --write-tree --name-only origin/<test> HEAD` → any conflict stops for the user, never resolved here;
else `tree=$(git merge-tree --write-tree origin/<test> HEAD)`,
`sha=$(git commit-tree $tree -p origin/<test> -p HEAD -m "Merge branch '<branch>' into <test>")`,
`git push origin "${sha}:refs/heads/<test>"` (rejected → fetch and repeat, never force). A migration repo's merge runs the
migration on that environment when it deploys: the user's own yes naming the DDL first, and wait for its deploy
before the next repo. Story → `jira.statuses.testing` (after fixes → `retest`). No PR, no review message, copies stay.
**`end <folder> <pr branch>`**, once the story is in `jira.statuses.staging`: the steps below as written.

## 1. What is being shipped

Each `.worktrees/<folder>-<repo>`: branch, story key, commits and changes against `origin/<base>` (`repos[].base`,
else `branches.base`). Nothing on the branch → no push, no PR. PR branch = `repos[].pr`, else `branches.pr`;
reviewers = `repos[].reviewers`, else `review.github`; `[]` → no reviewer, no review message (say so in the
summary). Neither set for a repo → ask; never guess a product's flow. A migration in the `migrations.repo` copy →
the migration PR too (4b).

## 2. Ready to push

1. Unsaved changes → commit `<KEY>-<n>: <what changed>`. Never `.env` or secrets.
2. The repo's `checks` in each copy; fix what fails. Formatters and `--fix` linters only on the branch's own files
   (`git diff --name-only origin/<base>...HEAD`); commit `<KEY>-<n>: lint and format`. A check already failing on
   `<base>` → say so; don't fix unrelated code. A check this branch breaks and you can't fix → stop and ask; a PR
   with it failing only on their yes, written under Notes for the reviewer.
3. **The `review` skill** on each copy (`../review/SKILL.md`): conventions, code review, simplify, security when it
   applies, and the verification run. Fix what it calls real (with the user's yes for anything beyond the story);
   list the rest with why under Notes for the reviewer. Never skip it, even for "a small change".
4. **Stop and ask** if: a schema change not confirmed; shared code changed that they haven't seen; the diff is large
   (> ~400 lines in a repo) → offer to split it into smaller PRs.
5. Conflicts: `git fetch origin` then `git merge-tree --write-tree --name-only origin/<pr> HEAD`. Not resolved here,
   never merge the PR branch in: list the files under Notes and tell the user.

## 3. The story and the evidence

1. Complete the story as `../../references/story.md` says, from what was really built. Fill Code Reviewer, due date,
   release, epic if missing (from `jira.defaults`; show them before saving).
2. Screenshots for UI changes: with the copy running, open each changed screen in the preview and save screenshots
   (the browser tools' screenshot, or ask the user for them). They go in the PR as images (`gh` can't upload: attach
   them by editing the PR in the browser, or commit none and list where they are); never commit them to the repo.

## 4. Push and open the PRs

Per repo with commits: `git push -u origin <branch>`. Push rejected (the remote branch moved, or 403) → stop and
tell the user plainly (403 → the `access` skill); never force. An open PR exists → refresh its description. Else
`gh pr create --repo <github> --base <pr branch> --head <branch> --title "<KEY>-<n> <Story title>"
--reviewer <repos[].reviewers, else review.github> --body …`. Order: migration PR (4b), backend, others; then edit the earlier ones so
every PR links every other. A PR from this branch already merged → a new PR.

Description (for the tester and the tech lead):
```
<One or two sentences: what this PR adds and why.>

**Story:** <jira.site>/browse/<KEY>-<n>
**Linked PR:** <org/other-repo>#<n> — <merge order if it matters>

## Depends on            (only when another PR must deploy first)
- <org/repo>#<n> — <what it adds>; it must deploy first, or <what fails>.

## Changes
### 1. <Area>
1. <Concise point>

## How to test
1. <Where to go> → <what to do> → <what should happen>
2. <Edge case>

## Screenshots
<before/after, or "added in a comment">

## Notes for the reviewer
1. <Merge order, conflicts with <pr branch> (files), schema change (exact SQL), shared code touched, what was not
   tested, review findings left as they are and why>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

`review.removeAutoReviewers` → `gh pr view <n> --json reviewRequests`, remove everyone not in the reviewer list.

### 4b. Schema change → the migration PR

Only with `migrations` and a migration on the branch. It merges first. Check: only migration file(s) (plus an entity
when that repo has one), each with a working `down`; down then up both passed on the **local** database. Push, open
it into that repo's PR branch with `migrations.reviewers`, in the shape above with the exact up/down SQL. Remove
auto-added reviewers not in that list.

Then move the story to `jira.statuses.review`: list its transitions and step through to it (IMS: To Do →
Development Started → In Progress → Pending Review → Code Review); tell the user which.

## 5. Tell the reviewer

Only when PRs were opened with a reviewer. Slack DM to `reviewer.<product>.slack.userId` (`slack_send_message`):
```
*Pull request review:*
*<KEY>-<n> <Story title>*
<One or two plain sentences: what this adds; merge order when it matters.>

<Repo> PR: <link>
Story: <jira.site>/browse/<KEY>-<n>
```
Slack single asterisks for bold. No Slack connector → give them the message to paste.

## 6. Check, clean up, report

1. The story's Development field (`jira.developmentField`) should list the branch and PRs (can lag a minute).
2. `node scripts/dev-flow.mjs end <folder>`: stops the apps and removes the copies; refuses with anything unsaved or
   unpushed. Never work around a refusal. The branch stays: `start <folder> <branch>` resumes.
   Before it, ask once: remove the copies (recommended) / keep them so Claude can answer review comments (tip below).
3. Report: PR links, story link, reviewer messaged, anything waiting on them (conflicts, migration first, untested
   parts). Last line: copies removed, or kept with the reason.
4. Optional tip, one line, never run it for them: "Want Claude to handle the tech lead's comments and failed checks
   while you wait? Open a new session in the copy's folder (`<copy path>`; removed copies come back with
   `/nawy-dev-flow:start <folder> <branch>`) and type `/steward leave conflicts with <pr branch> and product questions
   to me`. It never merges." Only a person can start `/steward`.
