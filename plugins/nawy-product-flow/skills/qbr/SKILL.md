---
name: qbr
description: Builds a Nawy product's quarterly business review (QBR) as a management storyline - the epics and features that went LIVE last quarter and their impact on numbers (never story counts, velocity or bug counts) - with each number marked Verified or Assumed; numbers come from the person, or the skill proposes a Metabase SQL query per feature to verify success (and runs it when database access is configured); ends with the next quarter's plan from quarter-plan. Use when someone asks for a QBR, quarterly review, quarter recap, "what did we achieve this quarter", or a quarter results deck for management. Not for planning the next quarter alone (quarter-plan), the monthly review (monthly-review) or the weekly review (review).
argument-hint: "[quarter] [product]"
---

# QBR: what went live, and what it changed

**This looks BACK**: what went live last quarter and which numbers it moved, as a management deck, ending with a
pointer to the next plan. **`quarter-plan` looks FORWARD** (strategy → streams → epics → features); run it for slide 6.

Neighbours: `weekly-review` = the weekly / bi-weekly deck; `monthly-review` = one month vs the month before; `standup` =
today's squad status.

The story management hears: **we set out to move these numbers → these features went live → this is what moved →
here is next quarter.** Rules: `../../references/management-rules.md` (no counts, no keys, no status names; every
number Verified or Assumed).

## 1. The yardstick

The quarter's plan: `<workspace>/outputs/quarter-plans/<YYYY>-q<n>/index.html` (its data block), or an earlier plan
the person points to (IMS: the owner's `roadmap/2026-q4/`). No plan → ask for the quarter's 2–4 goals and agree them
first.

## 2. What went live (build nothing yet)

From Jira (`../../references/jira.md`): epics and stories resolved to a released fix version (or merged to the prod
branch) inside the quarter. "Ready for Deployment", UAT or Done-but-unreleased is **not live**: it goes to "Moved to
next quarter". Jira not reachable → say so and stop (ask them to reconnect it). Group into **features** (an epic, or one story that matters on its own), each with its
live date and the plan's pillar/metric it served. Show one table:

| Feature | Live date | Plan pillar | Metric it should move | Number? |

Ask: which features to show (5–8 is right), and for each, the number and its source. Partly-done or dropped epics go
to a separate "Moved to next quarter" list with the person's one-line reason.

## 3. Impact numbers

For every chosen feature without a number, propose a query from `../analytics/references/impact-queries.md`: the
metric, before/after windows around the live date, the SQL, and how to read the result. `data.mode` = `direct` → run
it read-only and show the result; `queries` → hand the SQL over, they paste results back. Mark each number Verified
(query or report) or Assumed (estimate, target, unmeasured). No number → "not measured yet" + the query.

## 4. The deck

Show the slide outline (one line per slide, the numbers with their tags) and build only after a yes. Build on the review deck engine (`../weekly-review/assets/site/shared/`, components in `../weekly-review/references/building.md`;
copy once, link relatively) at `<workspace>/outputs/qbr/<YYYY>-q<n>/index.html`:
1. Cover: product, "Q<n> <YYYY> review", presenter, logo.
2. The quarter in one line + 3–4 headline metrics (before → after, Verified/Assumed chip).
3. Plan vs live, per pillar: what went live, what moved to next quarter.
4. One page per feature: problem → what we built → the number (+ demo video or screenshots if they exist; link,
   don't remake).
5. What we learned (their words, 3 bullets).
6. Next quarter: run `quarter-plan` (or link its page if already approved): objective, metrics, streams at a glance.
7. Sources and dates; the queries used, in a fold.

## 5. Check and hand over

Every slide at 1440 and 390 px, no console errors, no Jira key or count anywhere (search the HTML for the project key
and "stories"). Give the path. Sharing → `publish` (a PR, on a yes). Never send or post the deck yourself.
