---
title: What can it do
category: Help
who: Everyone
---
## What it does
Shows a one-screen menu of everything the dev-flow plugin does, with a sentence you can say for each. It then points you to the right focused help page or skill.
## Use it when
- You are new and don't know where to start
- You forgot which command does what
- You feel lost in the middle of a task
## Say
- "What is this plugin for?"
- "Help"
- "What can you do?"
- "Where do I start?"
## What you get
- What the plugin is for, in two plain sentences, and what it can do.
- How it fits with the other two Nawy plugins (product, dev, design) and where to start each.
- A table in the chat: I want to… / Say / Skill
- Links to the four help topics
- The safety promises that always hold
## Example
```text
You: help

Claude:
| I want to…                     | Say                                   | Skill        |
| Set up my laptop and the repos | "set me up to build"                  | setup        |
| Start work on a story          | /nawy-dev-flow:start filters IMS-2561 | start        |
| Finish and open the PR         | /nawy-dev-flow:end filters            | end          |
| Find why a bug happens         | "why does the units page show 0?"     | diagnose     |
| …                              |                                       |              |
Topics: help-dev · help-pr · help-access · help-claude
Which one do you want?
```
## Steps
1. Shows the menu table.
2. Lists the focused help topics.
3. Asks which topic or task you want.
4. Hands you to that skill.
## Good to know
- It explains; it doesn't run anything.
- A specific error goes straight to `access`, `db` or `diagnose`.
- Always true: work ends in a PR, Claude never merges, and asks before anything leaves your computer.
