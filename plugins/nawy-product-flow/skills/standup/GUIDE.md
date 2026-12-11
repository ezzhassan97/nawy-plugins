---
title: Daily standup brief
category: Report
who: PM
---
## What it does
Prepares a one-screen brief before the daily standup: what each person moved since the last one, who is blocked, which pull requests are waiting for review, and what shipped. It only reads Jira and GitHub; it changes nothing.

## Use it when
- You want to walk into standup knowing what moved.
- You need to know who is blocked or which PRs are getting old.
- You want a daily report for the squad.
- You want it ready every morning automatically.

## Say
- "Standup for IMS"
- "What did the squad do yesterday?"
- "Which PRs are waiting and who is blocked on E-realty?"

## What you get
- A Markdown brief in `product-workspace/outputs/standups/<date>-<product>.md`, shown in the chat.
- Up to 3 "Ask about" questions for today.
- Optionally, a scheduled task that runs it Sunday to Thursday before standup (only on your yes).

## Example
```text
You: Standup for IMS.

Claude: # IMS standup, Mon 7 Dec
Ask about: IMS-2561 in Code Review for 3 days; who reviews PR #412?

| Person    | Moved since last standup    | In progress now | Blocked / waiting     |
|-----------|-----------------------------|-----------------|-----------------------|
| Developer A | IMS-2558 → Ready For Testing | IMS-2561      | Code Review > 2 days  |
| Developer B | IMS-2549 → Done            | IMS-2570        | -                     |

PRs waiting: nawy-inventory-frontend #412, 3 days, no review yet.
Shipped: Floor plan library merged to prod.
```

## Steps
1. Claude sets the window: since the previous working day (Nawy week is Sunday to Thursday).
2. It reads what changed in Jira, per person.
3. It flags blockers: on hold, returned, long reviews, no update for 3+ days.
4. It lists open and merged PRs in the product's repos.
5. It writes the brief and shows it.

## Good to know
- Read-only: never moves tickets, comments, approves or merges.
- For the squad, not management: management outputs are `weekly-review`, `monthly-review` and `qbr`.
- "Shipped" means released or merged to prod, not "Ready for Deployment".
- If GitHub is unreachable it says so in one line and goes on with Jira.
