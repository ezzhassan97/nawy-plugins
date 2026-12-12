---
name: help
description: The starting point for help with any Nawy plugin. Explains in plain words what the three Nawy plugins (product, design, dev) are for, then shows a one-screen menu of every product-flow skill with the exact command to type and an example phrase, where the other plugins' help lives, and the guide site; or a focused topic - help product, help planning (quarter plan, roadmap, QBR, grooming, sprint), help analytics (data, Metabase, Mixpanel), help design. Use when someone says help, "what is this", "what can you do", "what skills do I have", "what do I type", "how do I…", "where do I start", or seems lost. Not for setting up (setup).
argument-hint: "[product | planning | analytics | design]"
---

# Help

## First: what this plugin is (say it in these plain words)

Does the product manager's paperwork and thinking with you: from an idea to a PRD and Jira stories, screen designs, plans and roadmaps, weekly and monthly reviews, data answers, announcements and demo videos, all in Nawy's look.

What it can do:
- Ideas, PRDs and user stories filed to Jira
- Screen designs and clickable prototypes
- Quarter plans, roadmaps, QBRs, standups and reviews
- Data questions, Mixpanel audits, release notes, demo videos, publishing to the product site

The three Nawy plugins (all from the `nawy` marketplace, one shared settings file):

| Plugin | For | Start with |
|---|---|---|
| `nawy-product-flow` | the product side: ideas, PRDs, stories to Jira, screen designs, reviews, roadmap, data, videos | `/nawy-product-flow:setup` |
| `nawy-dev-flow` | building in the real repos: your own running copy, a story to a PR for the tech lead, UAT, bug fixes | `/nawy-dev-flow:setup` |
| `nawy-design-flow` | one look without a designer: design system artifact, shared components, guardrails, page migration | `/nawy-design-flow:setup` |

Short and visual. Never more than one screen.

- No topic → show the menu below, then: "Say `help planning`, `help analytics`, `help design` or `help product` for
  more."
- A topic → read `topics/<topic>.md` and show it as it is (`product`, `planning`, `analytics`, `design`).
- No config (`~/.claude/nawy/config.json`) → say so first and offer `setup`.
- Something not working (a command missing, a plugin not loading, a setting ignored) → run the built-in `doctor`
  skill (`/doctor`) first, then `/reload-plugins`.

## Menu

Type the command, or just say the phrase. Show commands in full (`/nawy-product-flow:<skill>`), never bare names.

| Want to… | Say | Command |
|---|---|---|
| Get set up (start here) | "I'm new, set me up" | `/nawy-product-flow:setup` |
| Write a story → Jira | "story from these screenshots" | `/nawy-product-flow:story` |
| File a bug you saw | "file a bug: the filter resets" | `/nawy-product-flow:bug-report` |
| Think an idea through | "brainstorm X" | `/nawy-product-flow:ideate` |
| Users' feedback or competitors | "what are users saying about X" / "how do competitors do X" | `/nawy-product-flow:research` |
| Write a full spec | "PRD for X" | `/nawy-product-flow:prd` |
| Explain a flow visually | "visual spec of the X flow" | `/nawy-product-flow:visual-spec` |
| Design a screen | "design the X page" | `/nawy-product-flow:design` |
| Meeting → decisions and tasks | "turn these notes into action items" | `/nawy-product-flow:meeting-notes` |
| Clean the backlog | "groom the IMS backlog" | `/nawy-product-flow:backlog-grooming` |
| Plan the next sprint | "plan next sprint" | `/nawy-product-flow:sprint-plan` |
| Plan next quarter | "plan Q1" | `/nawy-product-flow:quarter-plan` |
| Roadmap page | "roadmap" | `/nawy-product-flow:roadmap` |
| Squad status | "standup" | `/nawy-product-flow:standup` |
| Quick update for a stakeholder | "status update on X for Ahmed" | `/nawy-product-flow:status-update` |
| Management review | "weekly review for Sunday" / "monthly review" | `/nawy-product-flow:weekly-review` / `monthly-review` |
| Quarter review | "QBR for Q4" | `/nawy-product-flow:qbr` |
| Answer a data question | "how many X last month" | `/nawy-product-flow:analytics` |
| Audit Mixpanel | "audit our Mixpanel" | `/nawy-product-flow:mixpanel-audit` |
| Announce a release | "announce the November release" | `/nawy-product-flow:release-announce` |
| Make a video | "demo video" / "launch video" | `/nawy-product-flow:demo-video` |
| Find AI wins | "where could AI help us" | `/nawy-product-flow:ai-opportunities` |
| Share a page | "publish this" | `/nawy-product-flow:publish` |
| Improve a skill | "make this a rule for everyone" | `/nawy-product-flow:improve-flow` |
| Design system, components, guardrails | "build our design system" | `/nawy-design-flow:help` |
| Build in the repos, PRs, UAT, bugs in code | "start IMS-1234" | `/nawy-dev-flow:help` |

Every skill with examples and what you get: https://nawy-product-plugins.vercel.app

Easy to mix up:
- **Forward or back?** `quarter-plan` plans the coming quarter; `sprint-plan` the next sprint; `qbr` reviews the
  quarter that ended; `roadmap` shows today.
- **Which report?** `standup` today (squad) · `status-update` one topic for one person · `weekly-review` every week
  or two (management) · `monthly-review` month vs month · `qbr` quarter impact.
- **Which document?** `ideate` choose · `research` evidence · `prd` the whole feature · `story` one ticket ·
  `bug-report` one bug · `visual-spec` a flow as a picture · `design` the screens.
- **Which data?** `analytics` answers a question · `mixpanel-audit` checks the tracking.

Nothing reaches Jira, Slack, GitHub or the site without your yes.
