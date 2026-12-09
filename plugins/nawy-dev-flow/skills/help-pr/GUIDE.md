---
title: How the PR works
category: Help
who: Everyone
---
## What it does
Explains what a pull request (PR, a request for the repo's owners to take your change) is and how `end` opens one: which branch it goes into, who reviews it, what the description holds, and what happens after.
## Use it when
- You wonder where your PR goes
- You want to know what the reviewer and tester will see
- You asked "why can't I merge it myself?"
## Say
- "Where does my PR go?"
- "Who reviews my PR?"
- "Why can't I merge?"
## What you get
- Seven short points in the chat, from target branch to after-merge tweaks
- Your own repos' PR branches when you ask "show my repos' PR branches"
## Example
```text
You: where does my PR go?

Claude: Each repo has its own PR branch in your setup. Today:
| Repo                       | PR into  |
| IMS frontend / backend     | staging  |
| ims-ai                     | testing  |
| E-realty                   | test     |
One PR per repo, small. A database change gets its own PR that merges first.
Claude shows you the summary and waits for your yes before anything is pushed.
You never merge; the reviewer does.
```
## Steps
1. Says what a PR is in one line.
2. Explains where it goes, who reviews, and what the description holds.
3. Explains what happens in Jira and after review comments.
4. Answers your specific question.
## Good to know
- Never: merge, approve, or push to staging, testing, main or prod (a safety hook blocks it too).
- To open one, use `end`.
