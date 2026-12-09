---
title: Read the repo's rules
category: Review and quality
who: Everyone
---
## What it does
Before any code is written or reviewed, it reads the repo's own rules (its AGENTS.md, rule files, lint setup, the closest existing feature and the design system) and turns them into a short checklist. The change is built to that checklist and checked against it again before the PR.
## Use it when
- You start building in a repo (start runs it for you)
- You want to know "how is code written here?"
- A reviewer said the PR "doesn't look like our code"
## Say
- "What are the rules of this repo?"
- "How is code written in the IMS backend?"
- "Load the conventions for ims-frontend"
## What you get
- A checklist of at most ~12 lines in the chat, pointing to the rule files
- The components and patterns new work must reuse
- The checks to run before a PR (lint, type-check, test, build)
## Example
```text
You: what are the rules of the IMS backend?

Claude: ims-backend conventions (read: AGENTS.md, CODE-STANDARDS.md, eslint, the units module)
1. Structure: new endpoints in src/modules/<feature>/, controller + service + dto
2. Data: DTOs validated with class-validator; errors via the shared exception filter
3. UI: n/a
4. Checks before the PR: npx tsc --noEmit · yarn lint · yarn test
5. Repo rules for this change: R7 every list query has a limit; no update pipelines on DocumentDB
6. Don'ts: format only changed files; no new dependency without asking
```
## Steps
1. Reads AGENTS.md / CLAUDE.md and the repo's rule files.
2. Reads the product profile's rules and your setup's rules.
3. Reads the lint, format and test setup.
4. Studies the closest existing feature and the design system.
5. Writes the short checklist and builds to it.
## Good to know
- Read-only: it changes nothing.
- A rule that blocks the feature → it stops and asks instead of bending the rule.
- No rule files at all → the closest feature and the lint config are the rules.
- Used by `start`, `review` and `end`.
