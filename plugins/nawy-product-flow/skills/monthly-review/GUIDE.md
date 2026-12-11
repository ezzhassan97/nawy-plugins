---
title: Monthly review
category: Report
who: PM
---
## What it does
Compares one month with the month before and builds a short deck: what shipped, what slipped and why, quality and what next month should fix. For the squad it can add delivery by person; for management it keeps only what went live and its impact.

## Use it when
- It is month end and you need a monthly report.
- Someone asks "how did November go?".
- You want a month-over-month comparison for the squad.
- You need monthly numbers for a management update.

## Say
- "Monthly review for IMS, November"
- "How did November go on E-realty? Squad audience"
- "Month-end review for management, Listing"

## What you get
- Draft numbers and candidate highlights in the chat to confirm first.
- A deck in `product-workspace/outputs/monthly/<YYYY-MM>-<product>/`.
- On your yes, sharing through `publish`.

## Example
```text
You: Monthly review, IMS, November, management.

Claude: November vs October (draft):
Shipped (released): Floor plan library, Data issue reporting
Slipped: Developer price sync (was due 25 Nov): your reason?
Quality and people slides: dropped for management.
Numbers only you have: listings with floor plans, with source and date?
Which features to show?
```

## Steps
1. You pick the month, product, audience (squad or management) and a headline.
2. Claude gathers Jira and merged PRs for this month and the one before.
3. It shows draft numbers and highlights and asks which features to show.
4. You confirm the list and add the numbers only you have.
5. It builds the deck: cover, the month in numbers, shipped, slipped, quality, next month.
6. It checks every slide and gives you the path.

## Good to know
- Shipped means Released; "Ready for Deployment" counts as still in flight.
- Management audience: no story, PR or bug counts, no people slides, every number Verified or Assumed.
- `weekly-review` is the weekly feature deck; `qbr` the quarter's impact; `standup` today.
- Nothing is sent or written to Jira without your yes.
