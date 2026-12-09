---
name: bug-scan
description: Hunts for bugs in a feature or in given Jira stories/bugs - tests it in a local worktree copy or on the deployed staging app (read-only for code), checks the screens, the API calls and the data, and writes a bug report; files Jira bugs only after the user says yes, each linked to its story and marked production or non-production. Use when the user says "bug scan", "find bugs in X", "test this feature", "is IMS-1234 broken anywhere", "check these stories for bugs", or gives story/bug links to test. Not for the formal UAT pass of stories waiting in product testing (uat-start), finding the cause of one known bug (diagnose) or fixing bugs (bug-fix).
argument-hint: "[KEY-n … | feature words] [local|staging]"
---

# Bug scan

Never changes code. Data: local copy freely; on staging only through the app's screens, records named
`BUGSCAN-TEST <what>`; never production data, never production writes. Production is looked at only when the user
says the bug is in production, and only read-only in the browser.

## 1. What and where

- Input: story/bug keys (`getJiraIssue`: requirements, acceptance criteria, comments, linked bugs) or feature words
  (find the screens and endpoints in the code: routes, page names, controller paths).
- Where (ask once, recommended first): **staging** (what testers see; needs the feature deployed — check as
  `uat-start` step 4) / **local** (a copy: `start <folder> <KEY>` or an existing one; needed for unmerged work).
- Staging access: the browser pane on `staging.app` from `dev-flow.json`; the user signs in themselves. Staging
  answers 403 → as `uat-start` step 1. Not deployed yet → offer local instead. Code to read:
  `node scripts/dev-flow.mjs uat-start <name>` (read-only copies at the deployed branch).

## 2. Plan (show it, the user adds or cuts)

Numbered checks: each requirement and acceptance criterion (action → expected), then the edges the feature implies:
empty / very long / Arabic (RTL) values, permissions and roles, filters + pagination + sort together, cancel and
discard, double submit, errors from the API, many rows, slow network, mobile width. Known reported bugs first when
links were given (re-test).

## 3. Test

Per check: do it on screen (`read_page`, `get_page_text`), read the calls behind it (`read_network_requests`: status,
payload, response) and the console (`read_console_messages`), and the data when it matters
(`node scripts/dev-flow.mjs sql "SELECT … LIMIT 50"`, read-only). A failure → screenshot, exact steps, and the cause in
code when visible (file:line in the read-only copy, `diagnose` skill style). Don't stop at the first bug.

## 4. Report (chat, and saved)

```
Bug scan: <feature / keys> on <staging @ sha | local copy> — <date>
Passed: 1, 2, 4–9
1. [High] <Area>: <what's wrong>
   Env: <non-prod: staging | prod> · Story: <KEY-n> · Steps: a → b → c · Expected: … · Actual: … · Cause: <file:line or "unknown">
```
Severity: High = blocks the user or corrupts data; Medium = wrong result with a workaround; Low = cosmetic.
Saved to `<product-workspace>/outputs/bugs/<date>-bug-scan-<slug>.md` (`../../references/workspace-layout.md`),
screenshots in a folder of the same name.

## 5. File in Jira (only after a yes, per bug)

The user says which findings are real and their priority. Then, per approved bug, show the draft and create on yes:
- Type: **Bug** (or a `[Bug]` Sub-task under the story when the project files bugs that way — check a recent one).
- Summary `[Bug] <Area>: <what's wrong>`; labels `bug`, `<KEY-n>`, and **`prod` or `non-prod`**; the project's
  environment field when it has one.
- Linked to the story (`relates to`, or parent for sub-tasks); assignee = the story's assignee; due date, release
  and epic per `jira.defaults` (`../../references/story.md`), all shown first.
- Description (HTML): environment + sha + browser; Steps (2–4 lines); Expected; Actual; Cause only when sure;
  screenshot attached when the connector allows.
Reply with the links. Next: `bug-fix <keys>` to fix them, or leave them for the developer.
