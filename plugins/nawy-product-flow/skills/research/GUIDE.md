---
title: User and competitor research
category: Discover and define
who: PM | PO
---
## What it does
Turns raw evidence into clear findings. For users: interviews, tickets, WhatsApp or sales feedback grouped into themes with counts and quotes. For competitors: how other products solve the same problem, with sources and screenshots. Ends with the opportunities and the next step.

## Use it when
- You have interviews or feedback and need the patterns.
- You want to know how competitors handle a feature before building it.
- You need evidence for a PRD or a management discussion.

## Say
- "What are brokers saying about the units page? Here are the notes"
- "Synthesize these 6 interviews"
- "How do other proptech apps show payment plans?"

## What you get
- A research write-up in `product-workspace/outputs/research/`: question, sources, themes or comparison table, ranked opportunities.
- Every claim backed by a quote, a count or a source link.
- Optionally a Nawy-style page to share.

## Example
```text
You: Synthesize these 6 broker interviews about the units page

Claude: Question: why do brokers leave the units page?
Theme 1: can't find units by delivery date (5 of 6), "I export to Excel to filter"
Theme 2: prices look outdated (3 of 6)
Opportunity 1: delivery-date filter (strongest evidence) → story?
```

## Steps
1. Agrees the question and the sources.
2. Reads and codes every source, or checks each competitor live.
3. Groups findings and counts the evidence.
4. Writes findings, opportunities and the next step.

## Good to know
- Quotes are anonymised; raw files with personal data never go on a page.
- Competitor claims always carry a source link and date.
- For options and trade-offs use `ideate`; for the spec use `prd`.
