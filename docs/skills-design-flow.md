# nawy-design-flow 2.4.0: skills

For anyone building a Nawy product without a designer: PMs, full-stack PMs, engineers. The target is what IMS
reached in IMS-2561 (`plugins/nawy-design-flow/references/ims-case.md`). Every skill reads
`~/.claude/nawy/config.json` (run `setup` first). Nothing is pushed, merged or published without your yes.

Status: **new-untested** = written in 2.4.0 from the IMS work, not yet run end to end on another product.

| Skill | What it does | Step by step | Inputs it needs | Status |
|---|---|---|---|---|
| `setup` | Onboards a product | 1. Shows the 5 steps and the IMS target 2. Asks 7 multiple-choice questions 3. Saves `designFlow.<product>` 4. Recommends the path | Product, platform, repo, URL, Figma / artifacts / screenshots, state, gallery choice | new-untested |
| `help` | Menu | 1. Table of needs, phrases, skills 2. The order | Nothing | new-untested |
| `scan` | Read-only baseline and score | 1. Finds stack, tokens, shared folders, screens, Figma 2. Counts plain controls, raw colours, library uses 3. Scores 0–100 vs last scan 4. Report + fix list | Repo path; Figma connector optional | new-untested |
| `system` | The ONE design artifact | 1. Source: code, Figma or 2–3 directions 2. DS-* boards 3. Login, shell, home (OK) 4. A page per menu item 5. Publish, save link | Scan, repo or screenshots | new-untested |
| `library` | Tokens, theme, shared components | 1. Tokens 2. Theme reads them 3. Raw components 4. Entity cards and drawers (variants) 5. Login, shell, home 6. Gallery page | Design system page, repo, a branch | new-untested |
| `guard` | Keeps people and agents on the system | 1. Repo skill 2. AGENTS.md section 3. Design check 4. Stop hook 5. Tests them | The library's `index.ts` and tokens | new-untested |
| `migrate` | Pages onto the library | 1. Order from the backlog 2. Per screen: swap, check live, tick 3. Numbers and PR write-up | Library + guard in place | new-untested |

Files shared by the skills:

| File | What |
|---|---|
| `references/lessons.md` | the rules learned on IMS: swap not redesign, one card per record, library first, the artifact's rules |
| `references/stacks.md` | where tokens, library, gallery and check live in React + MUI, Next.js + Tailwind, Flutter |
| `references/ims-case.md` | the IMS numbers and pieces, as the target |
| `templates/react-mui/` | tokens, index, theme notes, eslint check, check script, Stop hook, repo skill, AGENTS section, gallery page |
