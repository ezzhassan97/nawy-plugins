---
title: Status update for a stakeholder
category: Report
who: PM | PO
---
## What it does
Writes a short, plain-words update on one topic for one person or team: where it stands, what's next with dates, real risks and what you need from them. It reads Jira and the pull requests so you don't have to.

## Use it when
- Your manager, sales or operations asks "where are we with X?"
- You need to update another squad or a partner.
- You want a quick update in Arabic or English for WhatsApp or Slack.

## Say
- "Status update on the units filters for Ahmed"
- "Where are we with the brochure extraction? Short, for sales"
- "Write an email update on the December release for management"

## What you get
- A draft of 5–8 lines in the right tone and channel format.
- Saved in `product-workspace/outputs/updates/`.
- Sent through Slack only if you say yes.

## Example
```text
You: Status update on the units filters for Ahmed, WhatsApp

Claude: Units filters: on track
Done: delivery-date and price filters built, in testing since Tuesday.
Next: release on 18 Dec with the December version.
Need from you: the list of compounds sales want first, by Sunday.
```

## Steps
1. Reads the topic's Jira items and pull requests.
2. Asks who it's for and the channel, if unclear.
3. Writes the update, answer first.
4. Shows it; sends only on your yes.

## Good to know
- No ticket jargon for people outside the squad.
- For the squad's daily view use `standup`; for management decks `weekly-review`.
