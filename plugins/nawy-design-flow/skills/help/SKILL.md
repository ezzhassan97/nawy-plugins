---
name: help
description: Help for the design system with nawy-design-flow - what the plugin is for, then a short menu of every design skill with the exact command to type and example phrases. Use when someone asks for help with the design flow or design system ("help design flow", "what can the design plugin do", "how do I get a design system", "where do I start with design"). General help belongs to nawy-product-flow:help.
---

# Help: the design-flow menu

## First: what this plugin is (say it in these plain words)

Gives a product one consistent look without a designer or Figma, the way IMS did it: one design file with a Design System page, one shared component library in the code, and guardrails so every person and AI agent builds in the same look.

What it can do:
- Scan the frontend and score how consistent it is
- Build the design system artifact (Figma replacement)
- Build tokens and shared components in the repo
- Install guardrails and move pages onto the library

The three Nawy plugins (all from the `nawy` marketplace, one shared settings file):

| Plugin | For | Start with |
|---|---|---|
| `nawy-product-flow` | the product side: ideas, PRDs, stories to Jira, screen designs, reviews, roadmap, data, videos | `/nawy-product-flow:setup` |
| `nawy-dev-flow` | building in the real repos: your own running copy, a story to a PR for the tech lead, UAT, bug fixes | `/nawy-dev-flow:setup` |
| `nawy-design-flow` | one look without a designer: design system artifact, shared components, guardrails, page migration | `/nawy-design-flow:setup` |

## The menu

Show this table, then ask what they want to do.

| I want to… | Say | Command |
|---|---|---|
| Set up my product for the design flow | "set up design flow for E-realty" | `/nawy-design-flow:setup` |
| Know how consistent our UI is today | "scan the E-realty frontend" / "design audit" | `/nawy-design-flow:scan` |
| A design file (Figma replacement) with a Design system page | "build the design system artifact" | `/nawy-design-flow:system` |
| Tokens and a shared component folder in the repo | "build the component library" | `/nawy-design-flow:library` |
| Stop people and agents drifting from the look | "install the design guardrails" | `/nawy-design-flow:guard` |
| Move existing pages onto the library | "migrate the units page to the library" | `/nawy-design-flow:migrate` |
| Design one new screen in our look | "design the developers page" | `/nawy-product-flow:design` |

The order for a product with no design system: `scan` → `system` → `library` → `guard` → `migrate`. The target is
IMS (`../../references/ims-case.md`); the rules all steps follow are `../../references/lessons.md`.

Always true: nothing is pushed, merged or published without your yes; a design pass never changes what a screen
does.

General help and the product side: `/nawy-product-flow:help`. Every skill with examples: https://nawy-product-plugins.vercel.app
