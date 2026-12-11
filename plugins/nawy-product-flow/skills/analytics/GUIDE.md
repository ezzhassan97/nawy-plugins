---
title: Answer a data question
category: Measure
who: PM
---
## What it does
Turns a product question into a read-only SQL query for Metabase (or runs it, when read-only database access is set up), checks the result and answers insight first with 1-3 charts. The first time, it learns the product's database into a reusable reference.

## Use it when
- You need a number: how many, how much, a trend, a breakdown, a funnel.
- You want to know if a released feature is working.
- You want usage: how many users opened, clicked or used something (from Mixpanel).
- You need numbers for a review deck or QBR.
- Nobody has written down how the product's database fits together yet.

## Say
- "How many listings got floor plans last month?"
- "Write me a query for leads per compound in Q4"
- "Learn the IMS database"
- "How many brokers used the delivery-date filter this week?"

## What you get
- The SQL in one block, with steps to run it in Metabase (or the result, in direct mode).
- For usage questions: the Mixpanel report to build, step by step (or the result, with the Mixpanel connector).
- An answer in one line with the number, 2-3 bullets and 1-3 charts, each number tagged Verified or Assumed.
- A database reference in `product-workspace/references/db/` that grows each time.
- On request, an analysis page in `product-workspace/outputs/analytics/<topic>/`.

## Example
```text
You: Is the floor plan library working?

Claude: Metric: share of active listings with a floor plan, before vs after 14 Oct.
-- SQL (run in Metabase → New → SQL query → paste → Download CSV)
SELECT ... FROM listings ... LIMIT ...

(after you paste the CSV)
Listings with floor plans grew 18% → 31% since the library went live (Verified, Metabase, 9 Dec).
- Most growth in New Cairo compounds.
- 40 developers still have none: a target for ops.
```

## Steps
1. First time only: Claude drafts the database reference and asks what is wrong or missing.
2. It pins the question: metric, definition, period, breakdown.
3. It writes a SELECT-only query.
4. It checks the result: row counts, nulls, duplicates, a spot-check.
5. It answers insight first, with charts only when they add something.

## Good to know
- Read-only, always; never shows personal data, only totals.
- Staging or local data is never presented as real.
- Not `mixpanel-audit`, which checks whether the tracking itself is clean.
- Squad delivery numbers come from `standup` and `monthly-review`.
