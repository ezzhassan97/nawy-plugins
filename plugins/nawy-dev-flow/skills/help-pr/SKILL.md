---
name: help-pr
description: One-screen explanation of how the end skill opens a pull request - which branch it targets, who reviews, what the description holds, what the tester and tech lead see, and what happens after. Use when someone asks "where does my PR go", "who reviews it", "what does the PR look like", "why can't I merge", "what is a PR". Not for opening one (end).
---

# How the PR is opened

A **pull request (PR)** asks the repo's owners to take your branch's changes. You never merge it; the reviewer does.

1. **Where it goes**: each repo's own PR branch from your setup (`dev-flow.json` → `repos[].pr`). Examples today:
   IMS frontend/backend → `staging`; ims-ai → `testing`; E-realty → `test`. Check yours: "show my repos' PR branches".
2. **One PR per repo**, small. A database change gets its own PR that merges first. Over ~400 lines → Claude offers
   to split it.
3. **Reviewer**: the repo's reviewer from setup (or none, if you chose none). Auto-added reviewers are removed when
   your setup says so. The reviewer gets a short Slack DM with the links, on your yes.
4. **What they see** (the description): one-line summary, the story link, linked PRs and merge order, changes by
   area, **How to test** steps for the tester, screenshots, and Notes for the reviewer (conflicts, schema SQL, what
   wasn't tested).
5. **Jira**: the story moves to Code Review; the branch and PR show in its Development panel (the key in the branch
   name links them).
6. **Before any of this**, Claude shows you the summary (branches, PRs, reviewer, message) and waits for your yes.
7. **After**: comments arrive → say "address the review comments on filters"; it fixes on the same branch and
   pushes. Merged and you need a tweak → a new PR from the same branch.

Never: merge, approve, push to `staging`/`testing`/`main`/`prod`, or merge those branches into yours (a safety hook
blocks it too).
