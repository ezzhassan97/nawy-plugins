---
title: Improve the plugin
category: Improve
who: Everyone
---
## What it does
Turns something learned in a session (a repo rule, a gotcha, a changed access step, a better way to do a step) into one small edit to the shared dev-flow plugin. After your yes it opens a pull request to the plugins repo for the owner to review, so everyone gets it.
## Use it when
- A skill got something wrong and you know the right way
- The tech lead told you a rule every builder should follow
- An SRE Bot command or access step changed
- Your product has no built-in profile yet
## Say
- "Remember this for everyone"
- "The plugin got this wrong: ims-ai PRs go into testing"
- "Add this to the plugin"
## What you get
- The lesson in one sentence and the one file it belongs in
- The diff and PR text shown in the chat before anything is pushed
- A PR on the plugins repo (only on your yes), or a `.patch` in `outputs/improve-flow/` if you lack access
## Example
```text
You: remember this for everyone: the IMS backend needs redis running before start

Claude: Lesson: IMS backend copies fail to start without redis; start it first (seen today: ECONNREFUSED 6379).
Where: plugins/nawy-dev-flow/profiles/ims.json (a product fact)
Diff: + "notes": "Start redis (brew services start redis) before the backend."
Also: patch version bump, one CHANGELOG line, validate.sh ✓
PR title: improve: IMS backend needs redis before start — open it? (yes/no)
You: yes
Claude: PR opened on the plugins repo for the owner to review. I'll follow the rule for the rest of this session.
```
## Steps
1. Names the lesson in one sentence and how we know it.
2. Finds the smallest place it belongs (profile, skill, reference).
3. Makes the edit on a new branch, bumps the version, runs the checks.
4. Shows you the diff and PR text.
5. On your yes, pushes and opens the PR; gives you the link.
## Good to know
- Never merges; the owner reviews. Teammates get it after the merge and a plugin update.
- Never writes secrets (passwords, tokens, account IDs, `.env` values).
- Personal preferences go to your settings (`setup`), not the plugin.
- Product-flow lessons (stories, designs) use the product plugin's `improve-flow`.
