# nawy-product-flow 2.5.0: skills

For Nawy PMs and product owners. Every skill reads `~/.claude/nawy/config.json` (run `setup` first) and writes to
`<product>/product-workspace/outputs/<type>/`. Nothing reaches Jira, Slack, GitHub or the site without your yes.

Status: **ready** = proven in use · **new-untested** = written in 2.1.0, not yet run end to end · **needs owner
input** = works, but a decision from the owner would make it right.

| Skill | What it does | Step by step | Inputs it needs | Status |
|---|---|---|---|---|
| `setup` | Onboards anyone to any product | 1. Checks and guides installing git, Python, gh, Node, Vercel CLI 2. Asks 10 multiple-choice questions 3. Checks connectors 4. Writes config + workspace 5. Guided tour | Name, product, Jira project, repos, Mixpanel, data mode, site choice, channels | new-untested (rewritten) |
| `help` | Menu and focused help | 1. Shows the menu, or 2. a topic: product, planning, analytics, design | Nothing | new-untested |
| `meeting-notes` | Notes or transcript → decisions, action items, open questions | 1. Reads 2. Writes decisions, owners, dates 3. On yes: Jira tasks and a recap draft | Notes or transcript | new-untested |
| `bug-report` | One bug you saw → a clear Jira Bug | 1. Understands 2. Checks for a duplicate 3. Writes steps, expected/actual, severity 4. On yes: files it | Description, screenshot or recording | new-untested |
| `sprint-plan` | Next sprint's goal and scope that fit capacity | 1. Reads sprint, backlog, bugs, quarter plan 2. Asks capacity 3. Proposes must/should/if time 4. On yes: moves tickets in | Board, capacity | new-untested |
| `status-update` | One topic for one audience, answer first | 1. Reads Jira and PRs 2. Asks audience and channel 3. Writes 5–8 lines 4. Sends only on yes | Topic, audience | new-untested |
| `research` | User feedback themes or competitor comparison | 1. Agrees question and sources 2. Codes evidence or checks competitors live 3. Themes or table 4. Ranked opportunities | Notes, files, competitor names | new-untested |
| `story` | Story in Objective / Requirements / References / Testing, filed to Jira | 1. Reads screenshots, recording or text 2. Writes the story 3. Saves Markdown 4. Asks assignee, release, epic, due 5. Files on yes | Designs or a description; assignee | ready |
| `ideate` | Thinking partner for an idea | 1. Frames the problem 2. Checks Jira and past notes 3. 3–5 options table 4. Recommends 5. Saves a one-pager | The idea or problem | ready |
| `prd` | Full spec, split into stories | 1. Asks problem, metric, scope 2. Reads Jira, screens, code 3. Writes the PRD 4. Offers stories | The feature; repo access helps | ready |
| `quarter-plan` | Strategy → streams → epics → features → quarter roadmap | 1. Takes strategy, requests 2. Reads open Jira and the codebase 3. Shows the cascade for approval 4. Builds the plan page 5. Aligns Jira epics on a second yes | Commercial strategy (deck, doc or text) | new-untested |
| `qbr` | Quarter review: what went live and its impact | 1. Reads the quarter plan 2. Lists live features 3. Gets or proposes impact queries 4. Builds the deck (Verified / Assumed) 5. Adds next quarter's plan | Quarter plan, numbers or DB/Metabase access | new-untested (rewritten) |
| `roadmap` | Now / Next / Finished from Jira + the quarter plan | 1. Pulls epics, children, releases 2. Maps to the plan 3. Stages epics 4. Builds the page 5. Publishes to the Roadmap tab | Jira project; quarter plan optional | ready (extended) |
| `weekly-review` (was `review`) | Weekly / bi-weekly management deck | 1. Gathers Jira + merged PRs 2. Asks what goes in 3. Gets numbers, screens 4. Builds pages + demo videos 5. Publishes on request | Presenting date, screenshots, numbers | ready |
| `standup` | Daily squad brief | 1. Window since last standup 2. Jira moves 3. Blockers 4. PRs waiting 5. One-screen brief | Jira, gh | ready |
| `monthly-review` | The month vs the month before | 1. Audience (squad / management) 2. Gathers 3. Asks for numbers 4. Builds the deck 5. Checks | Month, product | ready |
| `analytics` | Learns the DB, answers data questions insight-first | 1. Builds the DB reference once 2. Pins the question 3. Writes read-only SQL (runs it if direct) 4. Checks 5. Answers with 1–3 charts | Metabase or a read-only connection; the backend repo helps | new-untested |
| `mixpanel-audit` | Event and property audit → tracking plan sheet + fix list | 1. Gets inventory (connector or Lexicon export) 2. Runs 8 checks 3. Writes the tracking-plan spreadsheet 4. Prioritized fix list 5. Offers stories | Mixpanel connector or CSV exports; key flows | new-untested, needs owner input (no Mixpanel connector seen yet) |
| `backlog-grooming` | Cleans a Jira board | 1. Scope 2. Pulls issues and epics 3. Findings tables with proposed actions 4. Clean epic structure 5. Applies approved rows only | Board or project, period | new-untested |
| `design` | New screens and prototypes in the product's design system (system and audit: `nawy-design-flow`) | 1. Learns the design language (repo skill, DS page) 2. Scope 3. Build from DS boards 4. Check 5. Saves learned rules | Frontend repo or screenshots | ready |
| `visual-spec` | Animated, interactive one-page explainer | 1. Agrees the question and views 2. Fills the template 3. Embeds extra diagrams 4. Checks at 1440/390 5. Publishes on request | PRD, story, notes or repo | new-untested |
| `release-announce` | One release, several drafts | 1. Asks release, channels, tone 2. Pulls the Jira version 3. Drafts Slack (tracker, live, heads-up), email, WhatsApp, in-app 4. Saves; you send | Release or feature; links | new-untested |
| `demo-video` | Walkthrough or launch film | 1. Pick mode 2. Story / beat script 3. Material (real screens) 4. Stills to check 5. Render MP4 (launch: 2 variations) | Screenshots or recording | ready (walkthrough); new-untested (launch) |
| `ai-opportunities` | AI explained, opportunities found, costs checked live | 1. Explain / find / check 2. Finds manual work 3. Scores in a table 4. Live prices from OpenRouter 5. Hands repo audits to dev-flow | Product, or the AI feature's usage numbers | new-untested |
| `publish` | A page on the product site, via a PR | 1. Checks the page 2. Finds the existing page for the topic 3. Adds or updates it the site's way 4. PR on yes; the owner deploys | Site repo access | ready |
| `improve-flow` | Turns a lesson into a skill edit | 1. Names the lesson and where it belongs 2. Drafts the smallest edit 3. Shows the diff 4. PR to nawy-plugins on yes | A local clone or GitHub access | new-untested |

## Shared references (plugin `references/`)

| File | What |
|---|---|
| `nawy-config.md` | shared config format (identical in both plugins) |
| `product-config.md` | this plugin's `productFlow` block: workspace, repos, Jira defaults, Mixpanel, data mode, site, channels |
| `workspace-layout.md` | where outputs go (mirrors dev-flow's) |
| `management-rules.md` | what management sees; Verified / Assumed numbers |
| `connectors.md` | how to check and connect Jira, GitHub, Slack, Mixpanel, Vercel, Drive |
| `jira.md` | Jira constants, filing a story with the defaults |
| `design-style.md` | Nawy artifact style: Poppins only, compact |
