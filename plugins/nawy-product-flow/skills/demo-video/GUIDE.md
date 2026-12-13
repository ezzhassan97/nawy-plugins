---
title: Make a demo video
category: Launch
who: PM
---
## What it does
Makes a product video from real screenshots or a screen recording. A walkthrough plays the screens in a laptop in the order of the user's flow, with camera glides, a spotlight, a label, a cursor click and numbered captions. A launch film is a short 20-45 second piece that sells one idea with fast text and product shots.

## Use it when
- A feature needs a demo for the weekly review or a Jira ticket.
- You want a walkthrough for training ops or sales.
- You are announcing a launch and want a short teaser.
- You have a screen recording that needs zooms and captions.

## Say
- "Make a demo video of the data issue reporting flow from these screenshots"
- "Turn this screen recording into a walkthrough"
- "Launch video for the floor plan library"

## What you get
- A scene list (walkthrough) or a beat script (launch) to settle before anything renders.
- Still frames of each scene to check the spotlight and captions.
- A 1920×1080 MP4 in `product-workspace/outputs/videos/<feature>/` (or inside the review's folder when `weekly-review` calls it).

## Example
```text
You: Demo video of reporting wrong data in IMS. 3 screenshots attached.

Claude: Mode: [A] Walkthrough (recommended) / [B] Launch film
(after A) Scenes:
0. Title: "New in IMS · Data Quality System"
1. "Spot wrong data on any property"   → spotlight on the price, label "Price looks wrong"
2. "Report it in one click"            → cursor clicks Report, label "One click"
3. "Tracked until it's fixed"          → spotlight on the status, label "Resolved"
4. Outro: "Live in IMS"
About 25 seconds. Change anything before I render stills?
```

## Steps
1. You pick the mode: walkthrough or launch.
2. Claude writes the scene list in the user's order and settles it with you.
3. You give real screenshots or a recording (it never mocks up UI).
4. It finds the coordinates on a grid and renders a still of every scene to check.
5. It renders the MP4 and gives you the path with one line per scene.

## Good to know
- Renders locally: Swift on a Mac, or JavaScript (Node) anywhere; on Windows always JavaScript, on a Mac setup asks which.
- Silent by default: no music or voice-over unless you ask; paid AI video or voice needs a cost and a yes first.
- `weekly-review` uses it for each feature's demo; `release-announce` offers a launch film.
