---
title: Improve the plugin
category: Improve
who: Everyone
---
## What it does
Turns a lesson from a session (a better template, a rule, a correction you made twice) into one small edit to the product-flow skill it belongs to. It shows you the diff and, after your yes, opens a pull request to the plugins repo for the owner to review.
## Use it when
- You corrected the same thing in a story twice
- You found a better template and want everyone to use it
- A skill should always do something it doesn't today
## Say
- "Make this a rule"
- "The story skill should always list the 3 newest releases"
- "This template is better, keep it"
## What you get
- A choice of where the lesson belongs: this product only, every product, or just you
- Product-only rules written straight into your `product-workspace/references/` (no PR)
- For every product: the diff in the chat, then a PR on the plugins repo on your yes
- No repo access → a `.patch` in `outputs/improve-flow/` to send to the owner
## Example
```text
You: make this a rule: story release choices should show the 3 newest unreleased versions

Claude: Lesson: release choices = the 3 newest unreleased versions.
Where: (1) every product, the story skill (recommended)  (2) IMS only  (3) just me
You: 1
Claude: Diff in plugins/nawy-product-flow/skills/story/SKILL.md
- Release: list the open versions.
+ Release: show the 3 newest unreleased versions.
Open the PR "improve: story release choices"? (yes/no)
You: yes
Claude: PR opened for the owner to review. Applies now in this session; teammates get it after the merge.
```
## Steps
1. Names the lesson and asks where it belongs.
2. Product-only → writes it to that product's references and stops.
3. Finds the plugins repo and drafts the smallest edit.
4. Shows you the diff.
5. On your yes: branch, checks, version bump, PR; gives you the link.
## Good to know
- One lesson per PR; never merges, the owner reviews.
- Never writes secrets or personal data.
- Dev-flow lessons (start, end, access) use the dev plugin's `improve-flow`.
