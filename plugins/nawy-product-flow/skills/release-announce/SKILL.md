---
name: release-announce
description: Drafts one release's announcement in several formats from Jira (the fix version or epics) and the person's notes - the squad's Slack release tracker, a Slack "now live" post, a stakeholder heads-up, a user email, a short WhatsApp text, and an in-app "What's new" note - asking which channels and which tone first; drafts only, the person sends. Use when someone says announce the release, release notes, "write the release message", "what's new" note, tell users / sales / ops about a feature, or launch announcement. Not for the management deck (review) or a video (demo-video).
argument-hint: "[release or feature]"
---

# Release announcement

**Drafts only.** Never send, post, schedule or email: the person copies and sends. (A Slack draft via
`slack_send_message_draft` only if they ask for a draft in Slack.)

## 1. Ask (one message, recommended first)

1. Which release: the current fix version (name it) / an epic / a feature they describe.
2. Channels (pick several): **Slack squad tracker** / Slack "now live" / stakeholder heads-up / user email /
   WhatsApp / in-app note. Defaults from `productFlow.<product>.channels`.
3. Audience and tone: **internal team, plain and direct** / business users (ops, sales), benefit-first / end
   customers, warm and short / Arabic or Franco-Arabic version too.
4. Anything to lead with (a number, a thank-you, a deadline) and links (the page, a demo video, the docs).

## 2. Gather

From Jira (`../../references/jira.md`): the version's issues with status, assignee and epic; group stories into
features (an epic, or a story that matters alone). From descriptions: the problem and what changed for the user, in
one line each. Bug fixes go in one "Fixes" line, or out. Personal data never. "Now live" only for what is Released
(version released or merged to prod); anything still in "Ready for Deployment" or testing → ask: wait, or say
"coming soon". Jira not reachable → draft from their notes only and say so.

## 3. Draft each chosen format

Formats and examples: `references/formats.md`. Rules for all of them:
- Lead with what changed for the reader, not what the team did. One line per feature.
- Customer-facing formats (email, WhatsApp, in-app): no Jira keys, no internal names, no status words.
- Numbers only if measured (Verified) or clearly labelled as a target.
- Each format fits its place: WhatsApp ≤ 400 characters, in-app ≤ 140 characters per item, email subject ≤ 50.

## 4. Hand over

Show each draft in its own code block (so it copies cleanly), with where it goes. Save all of them in
`<workspace>/outputs/announcements/<YYYY-MM-DD>-<release>.md`. Offer: a launch video (`demo-video`, launch mode).
