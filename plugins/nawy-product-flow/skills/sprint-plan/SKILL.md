---
name: sprint-plan
description: Plans the next sprint for a Nawy product squad - reads the board's backlog, the current sprint's leftovers, open bugs and the quarter plan from Jira, asks capacity (people, days off, holidays), proposes a sprint goal and a scope that fits (must, should, if time), with risks and what is not ready yet; on a yes sets the sprint in Jira. Use when someone says "plan next sprint", "what goes in the sprint", "sprint planning", "how much can we take this sprint". Not for cleaning the backlog (backlog-grooming) or the quarter (quarter-plan).
argument-hint: "[product] [sprint name or dates]"
---

# Sprint plan

Product and board: from the config (`jira.projects`, `jira.boards`); no config → `../../references/jira.md` and ask
the product. Read-only until the person says yes.

**Sprint or release?** `getJiraBoardConfig` first. Scrum board → plan the next sprint (`listJiraBoardSprints`).
Kanban board (IMS 1197 is) → plan the next release instead: the open `fixVersions` ("December Release"), flagging
any overdue one; everything below reads "sprint" as "release".

## 1. Gather

- Current sprint: what will not finish (carry-over), with its status.
- Ready backlog: the board's ready status (IMS `status = "To Do"`), `issuetype not in (Sub-task, Epic)`, by priority
  and epic; open bugs `issuetype in (Bug, "Production Bug")` by priority. Not ready = no "Acceptance criteria" heading
  in the description (read with `view: "evidence"`).
- The approved quarter plan or roadmap in the workspace (`outputs/quarter-plans/`, `outputs/roadmap/`), if any.
- Capacity, asked in one message: who is in the sprint, days off, holidays (Egypt public holidays, Ramadan hours),
  sprint length. Working days skip the Friday–Saturday weekend: a date that falls on one → ask (Thursday?). Past
  pace: story points done in the last 3 sprints, or with no points, tickets done per 2 weeks:
  `status changed to ("Ready for Deployment", "Released", "Done") during (-14d, now())` (and -28d/-14d, -42d/-28d).

## 2. Propose

```markdown
# <Product> sprint <name>, <dates>
Goal: <one sentence a manager understands>
Capacity: <people × days>, last 3 sprints did <n>

| Must | Should | If time |
|---|---|---|
Carry-over: … · Not ready (missing design, AC or answer): … · Risks: …
```

Rules: carry-over and blocker bugs first; nothing without acceptance criteria goes into Must; leave ~20% slack for
bugs and reviews; flag anyone over capacity. Save to `<workspace>/outputs/sprints/<YYYY-MM-DD>-<slug>.md`.

## 3. On yes

Sprint: move the approved tickets in with `manageJiraSprint` action `addIssues` (via `executeDestructive`, after
showing the list). Release: `editJiraIssue` `fixVersions`, and IMS Open tickets → "Ready for Dev" (`jira.md`). Never
start or close a sprint, never release a version. Offer the goal and scope as a short Slack message (draft).
