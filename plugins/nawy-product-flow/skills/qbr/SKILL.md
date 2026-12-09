---
name: qbr
description: Builds a Nawy product's quarterly business review (QBR) and the next quarter's plan - what the quarter delivered against its plan and metrics, what slipped, the link to the product vision, and the next quarter's objective, metrics, streams and epics - as a QBR deck and a quarter plan page. Use when someone asks for a QBR, quarterly review, quarter recap, next quarter's roadmap or plan, OKRs or quarter objectives. Not for the monthly review (monthly-review), the weekly review (review) or a rolling roadmap from Jira (roadmap).
argument-hint: "[quarter] [product]"
---

# QBR and next-quarter plan

Two outputs in `<productWorkspace>/roadmap/`: the QBR deck `quarter-reviews/<YYYY>-q<n>/index.html` and the next plan
`<YYYY>-q<n+1>/index.html`. When the owner's product workspace has an earlier quarter plan page (IMS:
`roadmap/2026-q4/`, data at the top of its script: `PILLARS`, `METRICS`, `STREAMS`), copy it and change only the
data; otherwise build both on the review deck engine (`../review/assets/site/shared/`, components in
`../review/references/building.md`).

## 1. The yardstick

The quarter's plan (its pillars, metrics with targets, streams → epics → features). No written plan → ask for the
quarter's objectives and agree them before judging anything.

## 2. What happened (build nothing yet)

Jira (`../../references/jira.md`): the quarter's epics and stories, resolved vs open; releases to prod (PRs merged into
the prod branch). Per epic: done, partly done, not started, dropped. Per metric: the person's measured value (ask;
never invent). Show one message: plan-vs-actual table, candidate wins, slips, and the questions only they can answer.

## 3. The QBR deck (management rules: no PR/story counts, no Jira keys or status names)

1. Cover: product, "Q<n> <YYYY> review", presenter, logo. 2. The quarter in one line + 3–4 metrics vs target.
3. Plan vs actual per pillar. 4. Wins: one card or page per big feature (reuse weekly review pages and demo videos;
link, don't remake). 5. Slips and lessons (their words). 6. Vision: where this quarter moved us. 7. Next quarter at a
glance. 8. Sources and dates.

## 4. The next quarter's plan

Agree the objective and metrics first. Then streams and epics: carry over unfinished epics, add new ones from their
priorities and the To Do backlog. Never create or change Jira epics or versions without a yes.

## 5. Check and hand over

Both pages at 1440 and 390 px, every slide and pop-up, no console errors. Design style:
`../../references/design-style.md`. Sharing → the `publish` skill.
