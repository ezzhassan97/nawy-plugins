---
title: Set up to build
category: Get started
who: PM
---
## What it does
Takes a Mac or Windows PC from zero to building in Nawy's real code. It checks and installs the tools (with your OK), asks a few multiple-choice questions about your product, clones the repos, walks you through access and proves it all works with a test run.
## Use it when
- It is your first day building with Claude in a Nawy product
- Another dev-flow command says it can't find your setup
- You want to change a setting: a repo, a PR branch, the reviewer, the database
- You moved to a new laptop
## Say
- "Set me up to build in IMS"
- "Change the reviewer for the backend to none"
- "I'm new and want to code in E-realty"
## What you get
- The tools installed and GitHub signed in (on your computer; Mac and Windows each get their own install commands)
- The repos cloned into `~/nawy/<product>/repos/` with the folder layout around them
- Your settings saved in `~/.claude/nawy/config.json` and `repos/dev-flow.json`
- A passing test run and a 5-minute tour; optional shortcuts like `/jd-start`
## Example
```text
You: set me up to build in IMS

Claude: Machine check
  ✓ git  ✓ Node 20  – gh (talks to GitHub)  – jq   → install gh and jq with Homebrew (Mac) / winget (Windows)? (yes/no)
...
Repos for IMS — please confirm
| Repo     | New branches from | PRs go into | Reviewer   |
| frontend | main              | staging     | lead-login |
| backend  | main              | staging     | lead-login |
Database for local work: (1) local copy, recommended  (2) staging tunnel  (3) decide later
...
Test run: database ✓  backend ✓ (health 200)  frontend ✓  data ✓
Next: try "/nawy-dev-flow:start filters IMS-2561"
```
## Steps
1. Checks the machine and installs what is missing, each only after your yes.
2. Signs you in to GitHub (you type passwords in the browser, never in the chat).
3. Asks one batch of questions: product, Jira board, repos, branches, reviewer, database, shortcuts.
4. Creates the folders, clones the repos, and walks you through access (`access`, `db`).
5. Writes your config and runs a test copy end to end, then removes it.
6. Gives a short tour of where things are and how the loop works.
## Good to know
- Already set up? It shows your settings and changes only what you ask.
- Secrets (passwords, `.env` values) never appear in the chat; you paste them into the file it names.
- No built-in profile for your product? It discovers the repos and can offer `improve-flow` to share the profile.
- Related: `access`, `db`, `workspace`, `help`.
