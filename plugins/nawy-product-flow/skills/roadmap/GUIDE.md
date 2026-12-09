---
title: Roadmap page
category: Plan
who: PM
---
## What it does
Shows where the product stands today. It reads Jira epics and releases plus the approved quarter plan, sorts each epic into Now, Next or Finished, and builds one compact roadmap page you can put on the shared site's Roadmap tab.

## Use it when
- Someone asks "what's coming?" or "what's in the next release?".
- You want the site's Roadmap tab refreshed after a sprint.
- You need an epics overview tied to the quarter's streams and metrics.
- You want to check which planned epics have no Jira epic yet.

## Say
- "Build the IMS roadmap"
- "Refresh the Roadmap tab for E-realty"
- "What's coming in Listing? Show me the release plan"

## What you get
- A short grouping table in the chat to adjust (hide, rename, reorder).
- One roadmap page in `product-workspace/outputs/roadmap/<product>-roadmap/`, updated in place on refresh.
- On your yes, a pull request to the shared site through `publish`.

## Example
```text
You: Roadmap for IMS.

Claude: From Jira and the Q1 2027 plan:

|              | Now                     | Next             | Finished            |
|--------------|-------------------------|------------------|---------------------|
| Data quality | Floor plans (60%)       | AI georeferencing| Masterplans         |
| Sync         | Developer sync (30%)    | -                | -                   |
Plan epic with no Jira epic yet: "Unit photos".
Jira epic outside the plan: IMS-2490 "Admin tools".
Hide anything, rename for the audience, or reorder Next?
```

## Steps
1. Claude pulls epics, their child tickets and releases from Jira (read-only).
2. It maps each epic to the quarter plan's streams, if a plan exists.
3. It stages each epic as Now, Next or Finished and shows the table.
4. You hide, rename or reorder.
5. It builds the page and checks it on desktop and mobile.
6. On your yes, `publish` opens a pull request for the site owner.

## Good to know
- Read-only on Jira: it never creates or edits epics. Planning is `quarter-plan`.
- "Finished" means released; work in "Ready for Deployment" still shows under Now.
- Management audience: no keys, no status names, no counts beyond the progress bar.
- `qbr` tells the quarter's results; this page only shows status.
