# Workspace layout: one folder per product, one place per output

The contract both plugins write by (`nawy-product-flow/references/workspace-layout.md` is its copy; if they
disagree, this one wins). The `workspace` skill creates it and keeps it tidy. Per-person paths live in
`~/.claude/nawy/config.json`, never in the plugin.

```
~/nawy/                                  root (config "root"; default ~/nawy)
├── AGENTS.md                            the products here and the safety rules
└── <product>/                           ims, erealty, listing, … (lowercase)
    ├── AGENTS.md                        the product: Jira project, repos, base → PR branch, reviewer
    ├── repos/                           the dev workspace (config "workspaces.<product>"; dev flow only)
    │   ├── AGENTS.md / CLAUDE.md        written by nawy-dev-flow:setup: repos, commands, safety rules
    │   ├── dev-flow.json                repos, branches, reviewers (format: dev-flow-json.md)
    │   ├── scripts/                     dev-flow.mjs and guards, copied from the plugin
    │   ├── <clone>/ …                   the main clones; never switch their branch
    │   └── .worktrees/                  one copy per piece of work (start / end)
    └── product-workspace/               (config "productWorkspaces.<product>")
        ├── AGENTS.md                    what goes in each outputs folder
        ├── references/                  what skills learn and reuse (not outputs)
        │   ├── db/                      analytics: schema, relations, business cases, saved queries
        │   ├── design-rules.md          design: the product's design language, grows as it learns
        │   └── tracking-plan.csv        mixpanel-audit: the approved tracking plan
        └── outputs/<type>/              every generated file, by type (table below)
```

**Finding the workspace**: `productWorkspaces.<product>` → else the older single `productWorkspace` → else
`<root>/<product>/product-workspace`. The dev workspace: `workspaces.<product>` → else `<root>/<product>/repos`.
Paths in the config always win (older setups such as `~/dev/ims` keep working).

## Output types

| `outputs/<type>/` | Skill |
|---|---|
| `stories/`, `ideation/`, `prds/` | product story, ideate, prd; dev `start` story drafts → `stories/` |
| `designs/`, `prototypes/`, `visual-specs/` | product design, visual-spec |
| `reviews/`, `standups/`, `monthly/`, `qbr/`, `quarter-plans/`, `roadmap/` | product weekly-review, standup, monthly-review, qbr, quarter-plan, roadmap |
| `analytics/`, `mixpanel/`, `backlog/` | product analytics, mixpanel-audit, backlog-grooming |
| `announcements/`, `videos/`, `ai/`, `improve-flow/` | product release-announce, demo-video, ai-opportunities, improve-flow (both plugins) |
| `meetings/`, `sprints/`, `updates/`, `research/` | product meeting-notes, sprint-plan, status-update, research |
| `briefs/` | one-pagers that fit nowhere else |
| `bugs/` | product bug-report; dev diagnose, bug-scan, bug-fix |
| `uat/` | dev uat-start (when kept) |
| `code-reviews/` | dev review (when kept) |
| `health/`, `architecture/`, `ai-audit/` | dev health, architecture, ai-audit |

A type not in the table → the closest one; a new type needs a line here and in the product plugin's copy first.

## File names

- `<YYYY-MM-DD>-<slug>.<ext>`, slug = Jira key and/or 2–5 words in kebab-case
  (`outputs/bugs/2026-12-09-bug-scan-IMS-1234.md`). A page with assets is a folder `<slug>/index.html` + `assets/`.
- **One file per thing, updated in place.** No `-v2`, `-final`, `copy`, `(1)`: rewrite the file; git or the date
  keeps history. A real new version (a new month, a new quarter) is a new dated file. A living document (an
  architecture map) keeps its first name and is rewritten.
- Raw exports with personal data stay in a `raw/` folder next to the output; never published, never on a page.

## AGENTS.md per folder

Short (under 30 lines). Skills replace only their own block between `<!-- nawy:start -->` and `<!-- nawy:end -->`,
never the whole file. Root: products and safety rules. Product: Jira project, repos with base → PR branch and
reviewer. `repos/`: the dev flow commands. `product-workspace/`: the output table above.

## Config keys (added in 2.1)

```json
{
  "root": "~/nawy",
  "workspaces": { "ims": "~/nawy/ims/repos" },
  "productWorkspaces": { "ims": "~/nawy/ims/product-workspace" },
  "jira": { "defaults": { "dueDays": 7, "release": "ask", "epic": "ask" } }
}
```

`jira.defaults` (a product can override under `jira.defaults.<product>`): due date = creation + `dueDays` (default
7); `release` / `epic` = `"ask"` (pick from the open ones each time, recommended) or a fixed fix-version name / epic
key. Always shown before a ticket is created, always overridable. The `workspace` skill offers to move old outputs
into this layout; it never moves clones that have worktrees.
