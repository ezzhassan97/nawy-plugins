---
name: bug-report
description: Files one bug a product person saw (in the app, on staging or production, or reported by a user) as a clear Jira Bug - checks for an existing ticket first, then writes steps to reproduce, expected vs actual, environment, severity and the screenshot or recording, and creates it on a yes. Use when someone says "file a bug", "log this bug", "this is broken", "a user reported X", or shares a screenshot of something wrong. Not for testing a story end to end (nawy-dev-flow:uat-start or bug-scan) or finding the cause in the code (nawy-dev-flow:diagnose).
argument-hint: "[what is wrong]"
---

# Bug report

Product: the one named, else the first in the config's `products` (`../../references/nawy-config.md`); no config →
ask the product (IMS, E-realty or Listing) and go on, and suggest `setup` once at the end. One bug per ticket.

## 1. Understand

From the description, screenshot or recording (for a video, the frames as the `story` skill takes them: Swift on a Mac, ffmpeg on Windows): where it
happens (page, environment: production / staging / local), what was done, what happened, what should happen, who
is affected and how often. Ask once, in one message, only what is missing for someone to reproduce it.

## 2. Already filed?

`searchJiraIssuesUsingJql`: `project = <KEY> AND issuetype in (Bug, "Production Bug") AND statusCategory != Done
AND (text ~ "<word 1>" OR text ~ "<word 2>" OR text ~ "<word 3>")` (one clause per word: a single `text ~ "a b c"`
needs all of them and misses near matches). A likely match → show it and ask: comment on it instead / it is different, file new.

## 3. Write

Title: `<Page or area>: <what goes wrong>` ("Units table: filter resets after paging").

- **Steps to reproduce** (numbered, from a clean start) · **Expected** · **Actual** · **Environment** (env, URL,
  browser or app version, account type, never passwords) · **Severity**: Blocker (no workaround, many users) /
  High / Medium / Low, with one line why · **Evidence**: the screenshot or frames.

Save to `<workspace>/outputs/bugs/<YYYY-MM-DD>-<slug>.md` and show it.

## 4. File on yes

`../../references/jira.md`: type Production Bug when seen on production (IMS), else Bug; priority from severity, assignee as the person says (or unassigned for
triage), the screenshots embedded the same way stories do. Report the link. Production bug that blocks users →
suggest telling the squad channel; draft the message, send only on yes.
