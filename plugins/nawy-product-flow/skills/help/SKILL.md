---
name: help
description: Shows what the Nawy product-flow plugin can do - a one-screen menu of every skill with an example phrase, or a focused topic - help product (what each skill does and what to say), help planning (quarter plan, roadmap, QBR, grooming), help analytics (data, Metabase, Mixpanel), help design (design system, prototypes, visual specs, videos). Use when someone says help, "what can you do", "what skills do I have", "how do I…", "where do I start", "help planning", "help analytics", "help design", or seems lost. Not for setting up (setup).
argument-hint: "[product | planning | analytics | design]"
---

# Help

Short and visual. Never more than one screen.

- No topic → show the menu below, then: "Say `help planning`, `help analytics`, `help design` or `help product` for
  more."
- A topic → read `topics/<topic>.md` and show it as it is (`product`, `planning`, `analytics`, `design`).
- No config (`~/.claude/nawy/config.json`) → say so first and offer `setup`.

## Menu

| Want to… | Say | Skill |
|---|---|---|
| Get set up | "set me up" | setup |
| Write a story → Jira | "story from these screenshots" | story |
| Think an idea through | "brainstorm X" | ideate |
| Write a full spec | "PRD for X" | prd |
| Explain a flow visually | "visual spec of the X flow" | visual-spec |
| Design a screen | "design the X page" | design |
| Design system, audit, component library, guardrails | "design audit" / "build our design system" | nawy-design-flow (`/nawy-design-flow:help`) |
| Plan next quarter | "plan Q1" | quarter-plan |
| Quarter review | "QBR for Q4" | qbr |
| Roadmap page | "roadmap" | roadmap |
| Clean the backlog | "groom the IMS backlog" | backlog-grooming |
| Squad status | "standup" | standup |
| Management review | "weekly review for Sunday" / "monthly review" | review / monthly-review |
| Answer a data question | "how many X last month" | analytics |
| Audit Mixpanel | "audit our Mixpanel" | mixpanel-audit |
| Announce a release | "announce the November release" | release-announce |
| Make a video | "demo video" / "launch video" | demo-video |
| Find AI wins | "where could AI help us" | ai-opportunities |
| Share a page | "publish this" | publish |
| Improve a skill | "make this a rule for next time" | improve-flow |

Easy to mix up:
- **Forward or back?** `quarter-plan` plans the coming quarter; `qbr` reviews the one that ended; `roadmap` shows today.
- **Which report?** `standup` today (squad) · `review` every week or two (management) · `monthly-review` month vs
  month · `qbr` quarter impact.
- **Which document?** `ideate` choose · `prd` the whole feature · `story` one ticket · `visual-spec` a flow as a
  picture · `design` the screens.
- **Which data?** `analytics` answers a question · `mixpanel-audit` checks the tracking.

Nothing reaches Jira, Slack, GitHub or the site without your yes.
