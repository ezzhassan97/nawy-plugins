---
title: Review before the PR
category: Review and quality
who: Everyone
---
## What it does
Checks a change the way a careful reviewer would, before it ships: the repo's rules, a bug-focused code review, a check against the Jira story, a simplification pass, a security pass when it matters, and a real run proving the feature works with data. It ends with a short verdict and what must be fixed.
## Use it when
- You think the story is done and want a second pair of eyes
- Before opening a PR (end runs it for you)
- You fixed something and want to know it's ready
## Say
- "Review my change"
- "Is my filters work ready?"
- "Check before I open the PR"
## What you get
- A verdict in the chat: ready, or ready after the listed fixes
- Must-fix items with file and line and why they matter to users
- Proof: checks passed, app runs, acceptance criteria walked, screenshots
- Saved to `outputs/code-reviews/` only if you ask
## Example
```text
You: review my filters work

Claude: Review: filters (backend main…IMS-2561-Unit-Filters, 6 files)
Ready: after fixes
Must fix: 1. units.service.ts:88 the date filter has no limit — big lists will slow the page
Should fix: 1. a duplicated date helper; the repo already has one in utils/date.ts
Left as is: the old export button styling — outside this story
Verified: checks ✓ · app ✓ · acceptance 3/4 (criterion 4 waits on fix 1) · screenshots: scratchpad
Ran: conventions, /code-review, /simplify (no security pass: no login or user data touched)
Fix the must-fix now? (yes/no)
```
## Steps
1. Says in two lines what changed and against which story.
2. Checks the diff against the repo's conventions checklist.
3. Runs the reviews that are installed: correctness, spec, simpler, security when needed.
4. Runs the checks, starts the app and walks the acceptance criteria with data.
5. Gives the verdict; fixes must-fix items on your yes and verifies again.
## Good to know
- Never pushes or opens a PR; that is `end`.
- Never says "ready" without the real run; if it can't run, the verdict says "not verified" and why.
- A whole-repo check is `health`, not this.
