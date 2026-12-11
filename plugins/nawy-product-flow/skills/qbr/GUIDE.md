---
title: Quarterly business review
category: Report
who: PM
---
## What it does
Looks back. It builds the management deck for the quarter that ended: which epics and features went live, and which numbers they moved. Every number is tagged Verified (measured) or Assumed (estimate), and the deck ends with a pointer to next quarter's plan.

## Use it when
- The quarter ended and management wants a results review.
- You need to show the impact of what the squad shipped, not how busy it was.
- You want a query to prove a feature worked.
- You want the quarter's story in one deck before planning the next one.

## Say
- "Build the Q4 QBR for IMS"
- "What did we achieve this quarter on E-realty?"
- "Quarter results deck for management"

## What you get
- A table in the chat of features that went live, with their live date and the metric each should move.
- A proposed SQL query per feature without a number (run for you when direct database access is set up).
- A management deck in `product-workspace/outputs/qbr/<year>-q<n>/`.

## Example
```text
You: QBR for Q4 2026, IMS.

Claude: Plan found (Q4 2026). Went live:

| Feature                  | Live date | Plan pillar  | Metric it should move       | Number?  |
|--------------------------|-----------|--------------|-----------------------------|----------|
| Floor plan library       | 14 Oct    | Data quality | Listings with floor plans   | Query ready |
| Data issue reporting     | 2 Nov     | Data quality | Time to fix wrong data      | You?     |
| Developer price sync     | 20 Nov    | Sync         | Prices updated within 24 h  | Query ready |
Moved to next quarter: AI georeferencing (in UAT, not live).
Which 5-8 to show, and do you have a number for "Time to fix"?
```

## Steps
1. Claude reads the quarter's plan as the yardstick (or agrees 2-4 goals with you).
2. It finds what went live in Jira and groups it into features.
3. You pick the features and give numbers; it proposes a query for each missing one.
4. It shows the slide outline and waits for your yes.
5. It builds the deck: headline metrics, plan vs live, one page per feature, lessons, next quarter.
6. It checks every slide and gives you the path.

## Good to know
- This looks back. To plan the coming quarter, use `quarter-plan`; its approved page fills the last slide.
- Never shows story, bug or PR counts, Jira keys or status names.
- "Ready for Deployment" or UAT is not live; it goes to "Moved to next quarter".
- Sharing goes through `publish`, on your yes. `weekly-review` is the weekly deck; `monthly-review` the monthly one.
