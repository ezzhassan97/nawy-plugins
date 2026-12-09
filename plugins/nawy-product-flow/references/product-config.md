# Config keys product-flow uses beyond nawy-config.md

All in `~/.claude/nawy/config.json`. No secrets in it, ever: no tokens, passwords, DB logins, API keys or `.env`
values.

## Shared with dev-flow (added in 2.1; format owned by `workspace-layout.md`)

```json
"root": "~/nawy",
"productWorkspaces": { "ims": "~/nawy/ims/product-workspace" },
"jira": { "defaults": { "dueDays": 7, "release": "ask", "epic": "ask" } }
```

`jira.defaults` (a product can override under `jira.defaults.<product>`): due = creation + `dueDays`; `release` /
`epic` = `ask` (show the open ones, recommended first) or a fixed fix-version name / epic key. Code reviewer = the
assignee (squad rule, `jira.md`).

## This plugin's own block: `productFlow`

Written only by this plugin's `setup`; other keys are never touched.

```json
"productFlow": {
  "ims": {
    "repos": ["NawyRE/nawy-inventory-frontend", "NawyRE/nawy-inventory-backend"],
    "frontendRepo": "NawyRE/nawy-inventory-frontend",
    "mixpanel": null,
    "data": { "mode": "queries", "metabaseUrl": "https://<metabase host>" },
    "site": { "mode": "shared" },
    "channels": { "slack": ["#inventory-squad"], "email": false, "whatsapp": false, "inApp": false },
    "designArtifact": null
  }
}
```

| Key | Meaning |
|---|---|
| `repos`, `frontendRepo` | GitHub repos read (read-only) by prd, design audit, quarter-plan, analytics |
| `mixpanel` | `{ "projectId": …, "boards": [names] }`, or `null` when the product has no Mixpanel (IMS) |
| `data.mode` | `direct`: the person has a read-only way to query (a connector, or the dev-flow `db` skill); `queries`: Claude writes Metabase SQL, the person runs it and pastes the result; `none` |
| `data.metabaseUrl` | where the person runs queries; never a login |
| `site.mode` | `shared` (the owner's site, through a PR) or `own` (their own Vercel site in `site.url` / `site.repo`) |
| `channels` | where release announcements go; drafts only, the person sends |
| `designArtifact` | link to the product's design artifact (Design System page + designs) |
