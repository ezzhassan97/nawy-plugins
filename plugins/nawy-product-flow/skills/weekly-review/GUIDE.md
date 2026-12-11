---
title: Weekly product review
category: Report
who: PM
---
## What it does
Builds your weekly or bi-weekly management review as an interactive deck. It gathers everything since the last review from Jira and merged pull requests, asks you what management should see, then builds one pitch page per feature with its problem, what was built, a demo video and the numbers.

## Use it when
- You present your product to management this week.
- You want a feature told as a short pitch with a demo, not a list of tickets.
- You want released, in testing, in progress and next in one place.
- You want to try it once with a quick sample review.

## Say
- "Build my weekly review for Sunday"
- "Review slides for what IMS released since the last review"
- "Bi-weekly review for E-realty, I present on the 14th"

## What you get
- Two rounds of questions in the chat: what goes in, then each feature's material.
- A deck page added to the side menu (for example "14th DEC, 2026 - Week 6") in `product-workspace/outputs/reviews/site/`.
- A demo video per feature, made with `demo-video`.
- On your request, a pull request to the shared site through `publish`.

## Example
```text
You: Weekly review for IMS, I present Sunday 13 Dec.

Claude: Covers 29 Nov to 13 Dec (Week 6).
1. Any big update to announce besides releases? (a milestone, a result, a risk)
2. Released / Testing / In progress, proposed features:
   [1] Floor plan library (released)     [2] Data issue reporting (UAT)
   [3] Developer price sync (in progress)
   Left out unless you want them: 4 bug fixes, 1 cosmetic change.
3. Next: [4] Unit photos  [5] AI georeferencing. Which, and in what order?
```

## Steps
1. You give the date you present; the period runs from the last review to that date.
2. Claude gathers Jira and merged PRs, quietly.
3. Round 1: you pick the big updates and features for each section.
4. Round 2: for each feature you confirm the draft and give numbers, screens and the page link.
5. It makes the demo videos, builds the pages and checks each one in the browser.
6. It gives you the path; publishing happens only when you ask.

## Good to know
- Never shows story or PR counts, Jira keys or status names, and never a number you did not give.
- "Ready for Deployment" shows as UAT, not released.
- `standup` is today's squad status, `monthly-review` a month vs the month before, `qbr` the quarter's impact.
- It never deploys; the site owner does.
