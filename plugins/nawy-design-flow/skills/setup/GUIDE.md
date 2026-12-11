---
title: Onboard a product
category: Get started
who: PM | Engineer
---
## What it does
Explains the design flow in one screen and asks seven multiple-choice questions about your product: platform, frontend repo, URL, existing Figma or designs, its state, and whether to add an in-app gallery. It then saves the answers and shows the path for your case.

## Use it when
- You just installed the plugin.
- Your product has no designer and you want one consistent look.
- You are starting a new product or a revamp and want a design system from day one.

## Say
- "Set up design flow for E-realty"
- "What can the design plugin do?"
- "Start a design system for Listing"

## What you get
- The five steps (scan, system, library, guard, migrate) with what each leaves you.
- Your answers saved in `~/.claude/nawy/config.json` under `designFlow.<product>`.
- The recommended path for your product's state, and an offer to start step 1.

## Example
```text
You: Set up design flow for E-realty.

Claude: (the 5 steps, IMS as the target: 2,294 plain controls → 6)
1. Platform? [web] mobile both
2. Frontend repo? ~/nawy/erealty/3d-model-building
…
6. State? live, no design system (most common)
7. Gallery page in the app? yes, admins only

Saved. Your path: scan → system → library → guard → migrate. Start the scan now?
```

## Steps
1. Shows what the plugin does and the IMS target.
2. Asks the seven questions in one message.
3. Saves the answers to your config.
4. Recommends the path and offers to start.

## Good to know
- Running it again shows your answers and changes only what you pick.
- No secrets are saved, ever.
- For one new screen in your current look, use `nawy-product-flow:design`.
