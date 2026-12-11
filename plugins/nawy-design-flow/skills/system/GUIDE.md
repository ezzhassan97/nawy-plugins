---
title: Design system artifact
category: Design
who: PM | Engineer
---
## What it does
Builds your product's one design artifact, the Figma replacement. Page 1 is the Design System: colour, type, sizes, raw components and entity cards with their variants. Then come login, shell and home, then one page per menu item. It learns from your code, Figma or screenshots; for a new or revamped product it first offers 2–3 directions to pick from.

## Use it when
- Your team designs without a designer and needs one reference.
- You want the look written down before building the library.
- A product is launching or getting a new look.

## Say
- "Build the design system artifact for E-realty"
- "Make our Figma as a Claude artifact"
- "Revamp the Listing look: give me directions"

## What you get
- One Claude artifact (link saved to your config) with DS-* boards and screen pages.
- Every board names its code component, so design and code match.
- A "missing" list that feeds `library`.

## Example
```text
You: Build the design system artifact for E-realty.

Claude: From the code (scan of 11 Dec) + 2 Figma files.
Page 1 Design system: 16 DS boards (colour, type, buttons, inputs, tags, tables, dialogs, drawers, unit card…).
Page 2 Login, shell, home: check these three before I do more pages.
Missing in code: count tag, empty state, one unit card (3 versions today).
Link: claude.ai/artifact/… Next: `library`.
```

## Steps
1. Picks the source: code, Figma, or 2–3 directions for new looks.
2. Builds the Design system page (DS-* boards).
3. Builds login, shell and home and waits for your OK.
4. Adds one page per menu item from the DS boards only.
5. Publishes and saves the link.

## Good to know
- One artifact per product; updates are new versions, never copies.
- Boards stay lean: components and a few one-line rules.
- One new screen later: `nawy-product-flow:design` adds it to this artifact.
