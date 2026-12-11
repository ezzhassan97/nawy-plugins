---
name: sprint-plan
description: Plans the next sprint for a Nawy product squad - reads the board's backlog, the current sprint's leftovers, open bugs and the quarter plan from Jira, asks capacity (people, days off, holidays), proposes a sprint goal and a scope that fits (must, should, if time), with risks and what is not ready yet; on a yes sets the sprint in Jira. Use when someone says "plan next sprint", "what goes in the sprint", "sprint planning", "how much can we take this sprint". Not for cleaning the backlog (backlog-grooming) or the quarter (quarter-plan).
argument-hint: "[product] [sprint name or dates]"
---

# Sprint plan

Product and board: from the config (`jira.projects`, `jira.boards`). Read-only until the person says yes.

## 1. Gather

- Current sprint: what will not finish (carry-over), with its status.
- Ready backlog: stories in the board's ready status, by priority and epic; open bugs by priority.
- The approved quarter plan or roadmap in the workspace (`outputs/quarter-plans/`, `outputs/roadmap/`), if any.
- Capacity, asked in one message: who is in the sprint, days off, holidays (Egypt public holidays, Ramadan hours),
  sprint length. Past velocity: story points or ticket count done in the last 3 sprints, when points exist.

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
bugs and reviews; flag anyone over capacity. Save to `<productWorkspace>/outputs/sprints/<YYYY-MM-DD>-<slug>.md`.

## 3. On yes

Move the approved tickets into the sprint (`editJiraIssue` sprint field, or tell the person to drag them when the
connector can't), never start or close a sprint. Offer the goal and scope as a short Slack message (draft).
