---
name: quarter-plan
description: Plans the next quarter for a Nawy product - takes the commercial strategy the person shares (slides, docs, a Drive link or typed notes), open requests, what is unfinished in Jira and what already exists in the codebase, and cascades it into STREAMS → EPICS → FEATURES, shown as a table for approval first; only after approval builds the quarter roadmap page (objective, metrics, streams board, epic pop-ups) and, on a separate yes, creates or aligns the Jira epics. Use when someone says plan next quarter, Q1 plan, quarter roadmap, OKRs, objectives for the quarter, "turn this strategy into a roadmap". Not for reviewing the quarter that ended (qbr) or a rolling roadmap from Jira (roadmap).
argument-hint: "[quarter] [product]"
---

# Quarter plan

**This looks FORWARD**: the company strategy → streams → epics → features for the coming quarter → a roadmap page,
then (optional, on a yes) the Jira epics. **`qbr` looks BACK** at what went live last quarter and what it moved.

Strategy first, structure second, page last. Nothing is built until the cascade is approved; nothing touches Jira
until a second yes. Neighbours: `roadmap` = today's Now / Next / Finished snapshot from Jira (it reads this plan,
never decides it); `backlog-grooming` = clean the board before planning.

## 1. Inputs (one message, then read)

Ask for, recommended first:
1. **Commercial strategy**: attach slides / PDF / doc, a Drive link, or type the 3–5 company goals for the quarter.
2. **Open requests** from stakeholders: a list, a Slack thread, a sheet, or "none".
3. Quarter and product (default: the next quarter, the config's first product).

Then quietly gather:
- **Unfinished in Jira**: open epics with their open children (`../../references/jira.md`), the current quarter plan
  if one exists (`<workspace>/outputs/quarter-plans/`), epics with nothing done for 60+ days (candidates to drop).
- **What exists**: read-only skim of `productFlow.<product>.repos` (pages, modules, jobs) so features say "extend X",
  not "build X" when X exists.
- The last QBR's lessons (`<workspace>/outputs/qbr/`), if any.

Stop conditions: no strategy at all → ask for the 3–5 company goals, one line each, and plan nothing until they come
(never invent a strategy). Jira not reachable → say so, plan from the strategy and requests only, mark carry-overs
"not checked". A plan for this quarter already exists → update that one in place, never a copy.

## 2. Cascade (show, don't build)

1. **Objective**: one sentence tying the product to the strategy.
2. **Pillars** (2–4) and **metrics** (one per pillar: name, direction ↑/↓, now, target; now/target tagged
   Verified / Assumed per `../../references/management-rules.md`).
3. **Streams → epics → features** as one table:

| Stream | Epic (a product module or topic) | Features (short) | Why (strategy goal / request) | Metric | Carry-over? | Size S/M/L |

Rules: every epic traces to a strategy goal, a request, or a metric (else it's flagged "no strategic link"); epics
are product modules/topics, never "Enhancements" or "General tasks"; carry-overs from Jira are marked; flag what is
too big for one quarter and suggest what to cut. Work in "Ready for Deployment" is not done (only Released is): it
stays a carry-over. End with: "Approve, or tell me what to move, cut or add."
Iterate until they say approved.

## 3. Build the roadmap page (after approval)

Copy `assets/quarter-plan.html` to `<workspace>/outputs/quarter-plans/<YYYY>-q<n>/index.html` and fill only the data
block at the top of its script (`QUARTER`, `PILLARS`, `METRICS`, `STREAMS`; features with `D('…')` done, `P('…')`
half, a plain string to do). The page draws the objective, metric cards, the streams board and epic pop-ups. Check
at 1440 and 390 px, no console errors. Give the path. Then offer `roadmap` (site Roadmap tab) and `publish`. Shown
to management → `../../references/management-rules.md` (no keys, no counts, every metric Verified / Assumed).

## 4. Jira (only on a separate yes)

Show a table: epic → action (**create** / **rename** existing KEY / **reuse** as is / **close** stale one, with the
reason), plus the fix version for the quarter if missing. Apply only the rows they approve, one by one, and report
the links. Never delete.
