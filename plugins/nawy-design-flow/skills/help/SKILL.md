---
name: help
description: A short menu of everything nawy-design-flow does, with example phrases. Use when someone asks "help" about the design flow, "what can the design plugin do", "how do I get a design system", "where do I start with design", or seems lost in the design steps.
---

# Help: the design-flow menu

Show this table, then ask what they want to do.

| I want to… | Say | Skill |
|---|---|---|
| Set up my product for the design flow | "set up design flow for E-realty" | `setup` |
| Know how consistent our UI is today | "scan the E-realty frontend" / "design audit" | `scan` |
| A design file (Figma replacement) with a Design system page | "build the design system artifact" | `system` |
| Tokens and a shared component folder in the repo | "build the component library" | `library` |
| Stop people and agents drifting from the look | "install the design guardrails" | `guard` |
| Move existing pages onto the library | "migrate the units page to the library" | `migrate` |
| Design one new screen in our look | "design the developers page" | `nawy-product-flow:design` |

The order for a product with no design system: `scan` → `system` → `library` → `guard` → `migrate`. The target is
IMS (`../../references/ims-case.md`); the rules all steps follow are `../../references/lessons.md`.

Always true: nothing is pushed, merged or published without your yes; a design pass never changes what a screen
does.
