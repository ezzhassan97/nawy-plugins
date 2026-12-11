---
title: Announce a release
category: Launch
who: PM
---
## What it does
Drafts one release's announcement in the formats you pick: the squad's Slack release tracker, a Slack "now live" post, a stakeholder heads-up, a user email, a short WhatsApp text and an in-app "What's new" note. It writes drafts only; you send them.

## Use it when
- A release just shipped and people need to know.
- Sales or ops need a heads-up on what changed for them.
- You want release notes or an in-app "What's new" note.
- You need the same news in English and Arabic.

## Say
- "Announce the December release for IMS"
- "Write a WhatsApp message to ops about the floor plan library"
- "Release notes and a 'what's new' note for E-realty"

## What you get
- Each draft in its own code block in the chat, with where it goes.
- All drafts saved in `product-workspace/outputs/announcements/<date>-<release>.md`.
- A Slack draft only if you ask for one there; nothing is posted.

## Example
```text
You: Announce the December release. Slack "now live" and WhatsApp to ops. Business users, benefit-first.

Claude: Slack "now live":
:rocket: Live in IMS
• Floor plans: upload once, every listing of the unit type shows it.
• Report wrong data in one click from any property.
Fixes: small improvements to search.

WhatsApp (312 / 400 characters):
*New in IMS* Floor plans now show on every matching listing, and you can report wrong data in one click ...
```

## Steps
1. Claude asks which release, which channels, audience and tone, and what to lead with.
2. It reads the release's tickets in Jira and groups them into features.
3. It drafts each chosen format within its length limit.
4. It shows the drafts and saves them; you copy and send.

## Good to know
- Drafts only: never sends, posts, schedules or emails.
- Only released work is called "live"; anything in "Ready for Deployment" or testing is "coming soon" or waits.
- Customer-facing formats have no Jira keys, internal names or status words.
- For a management deck use `weekly-review`; for a launch film use `demo-video`.
