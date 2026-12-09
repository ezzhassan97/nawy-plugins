---
title: Plan the next quarter
category: Plan
who: PM
---
## What it does
Looks forward. It turns the company strategy you share into a plan for the coming quarter: streams (big themes), then epics (product modules), then features. You approve the plan as a table first; only then it builds a quarter roadmap page, and on a second yes it lines up the epics in Jira.

## Use it when
- Management shared next quarter's commercial strategy and you need a product plan from it.
- You want to know what carries over from this quarter and what to drop.
- You need OKR-style objectives and metrics for the product.
- You are preparing the "next quarter" part of a QBR.

## Say
- "Plan Q1 for IMS from this strategy deck"
- "Turn these company goals into a roadmap for next quarter"
- "What should Listing focus on next quarter? Here are the requests we got"

## What you get
- A cascade table in the chat: stream → epic → features, with why, metric, carry-over and size.
- A quarter roadmap page in `product-workspace/outputs/quarter-plans/<year>-q<n>/`.
- On a separate yes: Jira epics created, renamed or closed, one approved row at a time.

## Example
```text
You: Plan Q1 2027 for IMS. Strategy deck attached; requests: "none".

Claude: Objective: make IMS the single trusted source of inventory data.
Metrics: Listings with complete data ↑ 62% → 80% (Assumed)

| Stream       | Epic         | Features                            | Why          | Carry-over | Size |
|--------------|--------------|-------------------------------------|--------------|------------|------|
| Data quality | Masterplans  | Track missing masterplans, AI geo   | Goal 1       | Yes        | M    |
| Data quality | Floor plans  | Floor plan library, bulk upload     | Goal 1       | No         | L    |
| Sync         | Developer sync | Auto price sync (IMS-2561)        | Request      | Yes        | S    |
"Developer portal" has no strategic link: flagged.
Approve, or tell me what to move, cut or add.
```

## Steps
1. You share the strategy (slides, PDF, Drive link or typed goals) and any open requests.
2. Claude reads open Jira epics, the codebase and the last QBR, quietly.
3. It shows the objective, metrics and the streams → epics → features table.
4. You move, cut or add until you say approved.
5. It builds the quarter roadmap page and checks it on desktop and mobile.
6. Optional: it shows the Jira epic changes and applies only the rows you approve.

## Good to know
- This looks forward. To look back at what went live last quarter, use `qbr`.
- `roadmap` shows where things stand today; it reads this plan but never changes it.
- Nothing is written to Jira without its own yes, and nothing is ever deleted.
- Work in "Ready for Deployment" is not done; it stays a carry-over.
