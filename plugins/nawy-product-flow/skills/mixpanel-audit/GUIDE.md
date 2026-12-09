---
title: Audit Mixpanel tracking
category: Measure
who: PM
---
## What it does
Checks the product's Mixpanel tracking end to end: duplicate events, broken names, data stuffed into event names, missing user and global properties, dead events and missing events for key flows. It gives you a tracking plan spreadsheet and a prioritized fix list.

## Use it when
- Mixpanel feels like a mess and nobody trusts the funnels.
- You cannot break a report down by user type, city or platform.
- You want one agreed tracking plan for developers to follow.
- Before building new dashboards.

## Say
- "Audit our Mixpanel"
- "Why can't I break down leads by city in Mixpanel?"
- "Build a tracking plan for E-realty"

## What you get
- A tracking plan spreadsheet in `product-workspace/outputs/mixpanel/<date>/tracking-plan.xlsx` (opens in Google Sheets).
- The top 10 fixes in the chat, each with who does it (PM in Mixpanel or developer in code).
- On your yes, stories for the developer fixes through `story`.

## Example
```text
You: Audit Mixpanel for E-realty.

Claude: 142 events, 310 properties checked.
Top fixes:
| # | Priority | Finding                                         | Fix                               | Who       |
|---|----------|-------------------------------------------------|-----------------------------------|-----------|
| 1 | P1       | No event for "Booking Confirmed": funnel breaks | Add event in the booking flow     | Developer |
| 2 | P2       | "Search", "search_performed" are one action     | Merge into "Search Performed"     | Developer |
| 3 | P3       | 12 events with 0 volume in 90 days              | Hide in Lexicon                   | PM        |
```

## Steps
1. Claude gets the list of events and properties from the Mixpanel connector, or guides you through a Lexicon export.
2. It asks for the 5-8 key flows and reads the tracking code (read-only).
3. It runs 8 checks: duplicates, naming, data in names, properties, global and profile properties, dead and missing events.
4. It builds the tracking plan sheet and the fix list.
5. Once you approve the plan, it saves it as the product's reference.

## Good to know
- Read-only on Mixpanel: you or a developer make the changes.
- Not `analytics`: this checks tracking quality, it does not answer business questions.
- Products with no Mixpanel project (IMS today) stop at the start.
