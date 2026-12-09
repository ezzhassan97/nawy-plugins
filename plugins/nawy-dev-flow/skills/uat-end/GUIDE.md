---
title: Close a UAT
category: Test and fix
who: PM
---
## What it does
Finishes a UAT session. Each tested story with open bugs goes back for fixes, and each clean story passes, both only after you confirm. It comments the result on each story and removes the read-only staging copies.
## Use it when
- You finished testing with `uat-start`
- A re-test is done and you want to pass or return the story
- You want to clean up leftover UAT copies
## Say
- "UAT is done"
- "Pass IMS-2561"
- "Return IMS-2561 for fixes and clean up"
## What you get
- Each story moved to its passed or returned status in Jira (on your yes)
- A short result comment on each story
- The UAT copies removed and a report of new statuses and bug links
## Example
```text
You: UAT is done

Claude: IMS-2561 has open bugs (IMS-2590) — move it back to Returned for Fix? (yes/no)
You: yes
Claude: Commented on IMS-2561:
  UAT on staging (backend 9c1e2b7, frontend 1d0aa42): 10 of 11 checks passed.
  Bugs: IMS-2590.
UAT copies for "2561" removed.
| Story    | New status         | Bugs     |
| IMS-2561 | Returned for Fix   | IMS-2590 |
```
## Steps
1. Finds the session (or lists the UAT copies and asks which).
2. Per story, checks for open bugs and asks to return or pass it.
3. Moves the story on your yes and comments the result.
4. Removes the UAT copies.
5. Reports each story's new status and its bug links.
## Good to know
- Never changes code, pushes or opens PRs.
- If a file in a UAT copy changed, it refuses and shows you first.
- `UAT-TEST` records stay on staging so developers can reproduce.
- Starts after `uat-start`.
