---
name: monthly-review
description: Builds a monthly review of a Nawy product (IMS, E-realty or Listing) - the month against the month before - what shipped, what slipped, quality (bugs, reopened, time to merge), delivery by repo and by person for squad audiences, and what next month should fix, as a Nawy-styled deck on the review skill's deck engine. Use when someone asks for the monthly review, month-end review, "how did November go", a month-over-month comparison, or numbers for a monthly report. Not for the daily standup, the weekly review (review) or a quarter (qbr).
argument-hint: "[month] [product]"
---

# Monthly review

**One month against the month before**, as a deck. Not `weekly-review` (the weekly / bi-weekly feature pitches), `standup`
(today) or `qbr` (a quarter's impact against its plan). Shipped means **Released** (a released fix version or merged
to the prod branch); "Ready for Deployment" is not shipped, it is in flight.

## 0. Ask first (one message)

1. Month and product (default: last full month, the config's first product).
2. Audience: **squad / you** (productivity and quality numbers allowed) or **management**
   (`../../references/management-rules.md`: only what went live and its impact, Verified / Assumed numbers; the
   quality and people slides are dropped).
3. A headline to lead with (a launch, a result, a risk).

## 1. Gather (build nothing yet)

From Jira (`../../references/jira.md`) and GitHub (`gh pr list --state merged --search "merged:<from>..<to>"` per repo
of the product, with the `GH_TOKEN` of `github.account`), for the month and the month before:
- **Shipped**: issues Released in the month (not Ready for Deployment) grouped by epic; PRs merged into the prod branch = releases
  (leave environment-promotion PRs out of "PRs merged").
- **Slipped**: in progress at the start of the month and still; epics past their due date.
- **Quality**: bugs created and resolved, reopened issues, median time to merge.
- **People** (squad audience only): done, PRs merged, in flight now.
When the owner's product workspace has the Development data (`site/dev-<product>/data.json`), use it: the site's
numbers win on any disagreement.

Show the draft numbers and candidate highlights in one message; ask which features to show and for any number only
they have (usage, adoption, business metrics, with source and date). Never invent a number. Build only after they
confirm the list. Jira not reachable → say so and stop; GitHub fails → one line saying so, go on with Jira.

## 2. Build

Copy the deck engine once from `../weekly-review/assets/site/shared/` (deck.css, deck.js, cover-visual.js) and the logo,
then use its components (`../weekly-review/references/building.md`). Output
`<workspace>/outputs/monthly/<YYYY-MM>-<product>/index.html` (`../../references/workspace-layout.md`). Slides: cover (product, "Monthly review · <Month
YYYY>", presenter, logo) → the month in numbers (4–5 metrics with delta; management: impact metrics only, never
counts of stories, PRs or bugs) → shipped (one card per feature) → slipped and
why (their words) → quality → people (squad only) → next month (3 things) → sources and dates. Design style:
`../../references/design-style.md`.

## 3. Check and hand over

Open in the browser, check every slide, give the path. Sharing → the `publish` skill. Never deploy, send or write to
Jira without a yes.
