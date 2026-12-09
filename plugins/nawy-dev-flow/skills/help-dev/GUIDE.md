---
title: How building works
category: Help
who: Everyone
---
## What it does
Explains, on one screen with a small diagram, how building works: `start` gives you a private copy, you build with Claude in plain words, `end` reviews it and opens the PR, and the reviewer merges. It then answers your question.
## Use it when
- You want to understand the loop before your first story
- You wonder what a "worktree copy" is
- You're not sure what happens after the PR
## Say
- "How does start and end work?"
- "What is a worktree copy?"
- "What happens when I start a story?"
## What you get
- A one-line diagram of the flow from Jira story to merged PR
- Four short steps: start, build, end, after
- Example phrases to try
## Example
```text
You: what happens when I start a story?

Claude:
 Jira story ──► start ──► your own copy ──► build with Claude ──► end ──► PR ──► reviewer merges
 (IMS-2561)     branch     .worktrees/filters-…  small commits      review
start reads the story, names a branch IMS-2561-Unit-Filters, copies each repo from main,
starts the apps and proves data shows. Your main folders are never switched.
Try: "start a copy for IMS-2561"
```
## Steps
1. Shows the diagram.
2. Explains start, build, end and after in one short paragraph each.
3. Says where settings and outputs live.
4. Answers your question.
## Good to know
- It only explains; to do it, use `start` and `end`.
- How the PR itself looks → `help-pr`.
