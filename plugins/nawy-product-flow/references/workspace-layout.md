# Workspace layout (product-flow copy)

Same rules as `nawy-dev-flow/references/workspace-layout.md`, kept here so this plugin works alone. If the two ever
disagree, tell the owner; the dev-flow copy wins.

```
~/nawy/                                  root (config "root"; default ~/nawy)
└── <product>/                           ims, erealty, listing, … (lowercase)
    ├── repos/                           the dev workspace (config "workspaces.<product>"; dev flow only)
    └── product-workspace/               (config "productWorkspaces.<product>")
        ├── AGENTS.md                    what goes in each outputs folder
        ├── references/                  what skills learn and reuse (not outputs)
        │   ├── db/                      analytics: schema, relations, business cases, saved queries
        │   ├── design-rules.md          design: the product's design language, grows as it learns
        │   └── tracking-plan.csv        mixpanel-audit: the approved tracking plan
        └── outputs/<type>/              every generated file, by type
```

**Finding the workspace**: `productWorkspaces.<product>` → else the older single `productWorkspace` → else
`<root>/<product>/product-workspace`. Paths in the config always win (older setups keep working).

## Output types written by this plugin

| `outputs/<type>/` | Skill |
|---|---|
| `stories/`, `ideation/`, `prds/` | story, ideate, prd |
| `designs/`, `prototypes/`, `visual-specs/` | design, visual-spec |
| `reviews/`, `standups/`, `monthly/`, `qbr/`, `quarter-plans/`, `roadmap/` | weekly-review, standup, monthly-review, qbr, quarter-plan, roadmap |
| `analytics/`, `mixpanel/`, `backlog/` | analytics, mixpanel-audit, backlog-grooming |
| `announcements/`, `videos/`, `ai/`, `improve-flow/` | release-announce, demo-video, ai-opportunities, improve-flow |
| `meetings/`, `bugs/`, `sprints/`, `updates/`, `research/` | meeting-notes, bug-report, sprint-plan, status-update, research |
| `briefs/` | one-pagers that fit nowhere else |

## File names

- `<YYYY-MM-DD>-<slug>.<ext>`, slug = Jira key and/or 2–5 words in kebab-case. A page with assets is a folder
  `<slug>/index.html` + `assets/`.
- **One file per thing, updated in place.** No `-v2`, `-final`, `copy`. A real new version (a new month, a new
  quarter) is a new dated file.
- Raw exports with personal data stay in a `raw/` folder next to the output; never published, never on a page.
