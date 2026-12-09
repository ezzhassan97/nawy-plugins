---
title: Get set up
category: Get started
who: Everyone
---
## What it does
Onboards you to the product side in plain words. It checks the tools you need, asks about your product, Jira board, repos, data access and site with a recommended answer for each, checks your connectors, saves your settings and creates your product workspace. It ends with a short guided tour.

## Use it when
- You are new and using these skills for the first time.
- Another skill says it found no settings.
- You want to change a personal setting, like your Jira defaults.
- You moved to a different product.

## Say
- "Set me up"
- "I'm new, onboard me for E-realty"
- "Change my Jira ticket defaults"

## What you get
- A checklist of tools and connectors (done, skipped, needs you), with the one-line fix for each.
- Your settings saved in `~/.claude/nawy/config.json`.
- Your product workspace folder, with its `AGENTS.md`.
- Optional shortcuts like `/jd-story`, and a 5-minute tour with one real try.

## Example
```text
You: Set me up.

Claude: Tools
| Tool   | Status | Needed for              |
|--------|--------|-------------------------|
| git    | ✓      | everyone                |
| gh     | ✗      | everyone (install now?) |
| node   | –      | only the JavaScript video renderer |

Questions (recommended first):
2. Product: [IMS] / E-realty / Listing / another
6. Data: ["give me queries"] / query directly / no data access
7. Site: [join the shared one] / deploy your own
...
```

## Steps
1. Claude checks git, Node, Python, GitHub CLI and Vercel CLI, and installs only on your yes.
2. It asks the setup questions in one numbered message.
3. It checks the Jira, GitHub, Slack, Mixpanel, Vercel and Drive connectors.
4. It saves your settings, keeping anything already there.
5. It creates your product workspace and any shortcuts you chose.
6. It shows the `help` menu and tries one thing live with you.

## Good to know
- Jira is required; the other connectors are optional and unlock specific skills.
- Anything that needs your password, you type yourself.
- Building in the code repos is a separate setup (`nawy-dev-flow:setup`).
- Run it again any time to change one setting.
