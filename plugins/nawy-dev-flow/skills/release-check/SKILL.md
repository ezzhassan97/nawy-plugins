---
name: release-check
description: Checks a just-released feature on PRODUCTION - takes the stories of a release (keys, a fix version or "what was released today"), walks each one's acceptance criteria in the browser on the live app, read-only, and per story either moves it from Released to Done after a yes (all checks passed) or files a Production Bug linked to it (a check failed). Use when the user says "release check", "verify the release on prod", "check IMS-1234 on production", "is it working live", "post-release check", "validate what we released", "smoke test prod". Not for testing before release on staging (uat-start, bug-scan), finding a bug's cause (diagnose) or fixing it (bug-fix).
argument-hint: "[KEY-n … | fix version | today]"
---

# Release check: is what we released really working on production?

After a release, each story is opened on the live app and its acceptance criteria are checked on screen. All pass →
the story moves to Done. Something fails → a Production Bug is filed on it and it stays where it is.

Settings: `<workspace>/dev-flow.json` → `prod.app`, `jira.statuses.released` / `done` (`../../references/dev-flow-json.md`).
Missing → ask once and save.

## Rules (production)

- **Look, don't touch.** Open, search, filter, sort, open details, export/download. Never create, edit, delete,
  approve, publish, send or import on production, and never submit a form.
- A check that can only be proven by changing data → mark it **"needs a write"** in the plan. Do it only if the
  user says yes to that exact check and names the record to use; otherwise report it "not checked".
- The user signs in themselves in the browser pane; never type or ask for a password. Never production SQL, never a
  production tunnel, never code changes.
- Real customer data stays out of the report: names, phones, emails are masked in text and screenshots are cropped
  to the feature.
- Nothing moves or is filed in Jira without a yes.

## 1. Which stories

- Keys given → those. A fix version → its stories. "today" / nothing → JQL: project, status =
  `jira.statuses.released`, status changed in the last 3 days; show the list and let the user cut.
- A story not in `released` (e.g. Ready for Deployment) → say it is not released yet and skip it.
- Per story read: requirements, acceptance criteria, testing notes, its linked bugs, the PR(s) from the Development
  field (which screens and endpoints changed).
- Really live? When the repo has a prod branch: `git fetch` + `git branch -r --contains <merge sha>` on the main
  clone shows the prod branch. Not there → "released in Jira but not on prod yet", skip.

## 2. Plan (show it, wait for a yes)

| # | Story | Check (action → expected) | Type |
|---|---|---|---|
| 1 | KEY-n | Units → filter by delivery date → only units in range | read-only |
| 2 | KEY-n | Create a unit with the new field → saved | needs a write |

One row per acceptance criterion, plus two always: the screen loads with no console error and no failed (4xx/5xx)
call, and the screen next to the change still works (regression). Keep it to what the story changed; the deep hunt
is `bug-scan` on staging.

## 3. Check on production

Open `prod.app` in the browser pane (403 or a login page → the user signs in or connects the VPN, see `access`).
Per check: do it on screen (`read_page`, `get_page_text`), read the calls behind it (`read_network_requests`) and the
console (`read_console_messages`), take one cropped screenshot as proof. Result: **pass / fail / not checked** (why).
A feature flag or role hides the feature → "not checked: not visible for this user", never a pass. Don't stop at
the first failure.

## 4. Report (chat, and saved)

```
Release check on production — <date> — <fix version or keys>
| Story | Checks | Result | Next |
| KEY-1 | 5/5 | Passed | move to Done? |
| KEY-2 | 3/4 | Failed: export ignores the date filter | file Production Bug? |
| KEY-3 | 2/4, 2 not checked (need a write) | Incomplete | you check, or yes to write |
```
Saved to `<product-workspace>/outputs/bugs/<date>-release-check-<slug>.md`, screenshots in a folder of the same name.

## 5. Jira (one yes per group, shown first)

- **Passed (every check pass, none "not checked")** → on yes: move to `jira.statuses.done` (list the transitions,
  pick by the status it leads to; none → say what is available) and comment:
  `Verified on production <date>: 5 of 5 checks passed.`
- **Failed** → per failure show the draft, create on yes: type **Production Bug** (no such type → Bug with the
  project's environment field = Production and label `prod`); summary `[Prod] <Area>: <what's wrong>`; linked to the
  story; assignee = the story's assignee; priority proposed (High = blocks users or wrong data), the user decides;
  description: Steps, Expected, Actual, since which release, masked screenshot. The story is **not** moved; comment
  `Production check <date>: 3 of 4 passed. Bug: KEY-n.` A High one → offer a Slack draft to the tech lead (sent only
  on yes).
- **Incomplete** → nothing moves; say what is left.

Reply with the links. Next: `bug-fix <key>` for the bug, then this skill again after the fix is released.
