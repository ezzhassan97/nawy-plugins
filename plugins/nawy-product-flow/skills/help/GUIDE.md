---
title: What can I do?
category: Help
who: Everyone
---
## What it does
Shows everything the product-flow skills can do on one screen: what you want, what to say, and which skill does it. Topics go deeper on product work, planning, analytics or design, and it points out which neighbouring skills are easy to mix up.

## Use it when
- You are lost or new and want to see what is possible.
- You are not sure which skill fits ("is this a review or a QBR?").
- You want example phrases to start with.
- You want the planning loop explained.

## Say
- "What is this plugin for?"
- "Help"
- "Help planning"
- "What's the difference between quarter plan and QBR?"

## What you get
- What the plugin is for, in two plain sentences, and what it can do.
- How it fits with the other two Nawy plugins (product, dev, design) and where to start each.
- A one-screen menu in the chat: want to, say, skill.
- An "easy to mix up" list: forward or back, which report, which document, which data.
- A focused topic page (product, planning, analytics, design) when you ask for one.

## Example
```text
You: Help planning

Claude:
| Skill        | When                  | What you get                                      |
|--------------|-----------------------|---------------------------------------------------|
| quarter-plan | before a quarter      | streams → epics → features, then the quarter page |
| roadmap      | any time              | Now / Next / Finished for the site's Roadmap tab  |
| qbr          | quarter end           | what went live and its impact, then next quarter  |
The quarter loop: groom → plan → roadmap → weekly reviews → QBR → next plan.
```

## Steps
1. Claude checks your settings exist (none → it offers `setup`).
2. No topic → it shows the menu and the "easy to mix up" list.
3. A topic → it shows that topic's page.

## Good to know
- Never more than one screen.
- Setting up is `setup`, not this.
- Nothing reaches Jira, Slack, GitHub or the site without your yes.
