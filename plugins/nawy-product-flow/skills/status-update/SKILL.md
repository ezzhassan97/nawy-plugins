---
name: status-update
description: Writes a short status update on one topic (a feature, epic, bug, release or initiative) for one audience - a manager, sales, operations, another squad or a partner - from Jira, merged PRs and the person's notes: where it stands, what changed, what's next with dates, risks and what is needed from them; in the person's language and the channel's format (Slack, WhatsApp, email). Use when someone says "status update on X", "where are we with X", "update Ahmed on X", "write a quick update for sales", "what do I tell management about X". Not for the squad's daily brief (standup), the management deck (weekly-review) or a release announcement (release-announce).
argument-hint: "[topic] [for whom]"
---

# Status update

One topic, one audience, one screen. Product: from the config's `products` unless named.

## 1. Gather

The topic's Jira items (epic and children, or the keys given): status, last changes, due dates, fix version,
blockers; the related merged and open PRs in `productFlow.<product>.repos` (read-only); any notes the person adds.
Ask in one message only: who it is for and the channel, when unclear.

## 2. Write

Lead with the answer. For a manager or partner, no ticket jargon (say "in testing", not "Ready for Re-test").

```
<Topic>: <on track / at risk / late / done>
Done: …
Next: … by <date>
Risk: … (only if real)
Need from you: … (only if real)
```

Slack and WhatsApp: under 8 lines, no tables. Email: a subject line and the same lines. Arabic or English as the
person's preference (`you.prefs.language`) or the audience's.

## 3. Send

Show the draft. Copy-ready by default; Claude sends through the Slack connector only after an explicit yes naming
the channel or person. Save to `<productWorkspace>/outputs/updates/<YYYY-MM-DD>-<slug>.md`.
