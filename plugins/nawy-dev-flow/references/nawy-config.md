# ~/.claude/nawy/config.json: one person's settings

Shared by the three plugins (`nawy-dev-flow`, `nawy-product-flow`, `nawy-design-flow`). It lives outside the plugins, so updates never
overwrite it. Written by any `setup` skill; each fills only its own part and keeps the rest. The person can edit
it or rerun setup any time. No secrets in it, ever: no tokens, passwords, DB logins or `.env` values.

```json
{
  "version": 2,
  "you": { "name": "Jane Doe", "role": "Product Owner", "jira": "<your Jira account id>",
           "prefs": { "language": "English", "detail": "short", "level": "plain" } },
  "products": ["ims"],
  "prefix": "jd",
  "github": { "account": "jane-nawy", "org": "NawyRE" },
  "jira": {
    "site": "https://nawy.atlassian.net",
    "cloudId": "0017b80f-36c4-4d72-b6b0-86e2ec8403f6",
    "projects": { "ims": "IMS", "erealty": "ER", "listing": "NLP" },
    "boards": { "ims": 1197, "erealty": 1365 }
  },
  "reviewer": {
    "ims": { "github": ["mazenfayez"], "jira": "<account id>", "slack": { "userId": "U…", "name": "Mazen Fayez" } }
  },
  "db": "local",
  "workspaces": { "ims": "~/nawy/ims/repos" },
  "productWorkspace": "~/nawy/ims/product-workspace",
  "site": {
    "url": "https://ims-product-workspace.vercel.app",
    "repo": "ezzhassan97/ims-product-workspace",
    "owner": "Ezz Hassan"
  },
  "video": { "renderer": "swift" },
  "thirdParty": ["ponytail", "mattpocock-skills", "impeccable"]
}
```

| Key | Used by | Meaning |
|---|---|---|
| `you` | all | name (on covers and stories), role, own Jira account id (assignee of own work); `prefs`: how they like answers (language, short or detailed, plain or technical), also written as a short block in their `~/.claude/CLAUDE.md` so every session follows it |
| `products` | all | which products they work on: `ims`, `erealty`, `listing`. A skill with no product named uses the first |
| `prefix` | setup | short prefix for their personal shortcut commands in `~/.claude/commands/` (`/jd-start` → `nawy-dev-flow:start`) |
| `github.account` | all (setup asks it) | the `gh` login that sees NawyRE; every GitHub command runs with `GH_TOKEN=$(gh auth token --user <account>)` in the same shell, never `gh auth switch` |
| `jira.*` | all | the site, cloudId, the Jira project key and board per product |
| `reviewer.<product>` | dev end, story | who reviews their PRs: GitHub logins, Jira account id (Code Reviewer field), Slack user for the review message |
| `db` | dev | `local` (a local database copy, recommended) or `staging-tunnel` (read-only by default) |
| `workspaces.<product>` | dev | the folder holding that product's clones, `.worktrees/`, `scripts/dev-flow.mjs` and `dev-flow.json` |
| `productWorkspace` | product | where product outputs go: `outputs/stories`, `ideation/`, `prds/`, `designs/`, `reviews/`, `briefs/` |
| `site.*` | publish, review | the shared product workspace site (default the owner's), its repo, and who deploys it |
| `video.renderer` | demo-video | `swift` (Mac) or `node` (any computer) |
| `thirdParty` | setup | the recommended plugins installed from the `nawy` marketplace |

Finding it: read `~/.claude/nawy/config.json`. Missing → run the `setup` skill of the plugin in use first.

Added in 2.1:
- Folder layout keys `root`, `workspaces.<product>`, `productWorkspaces.<product>` and Jira defaults
  `jira.defaults` (due days, release, epic): `nawy-dev-flow/references/workspace-layout.md` (copy in
  `nawy-product-flow/references/workspace-layout.md`).
- The product side's per-product settings (Mixpanel, data, channels, …): `nawy-product-flow/references/product-config.md`.

Added in 2.4 (`nawy-design-flow` setup), per product:

```json
"designFlow": {
  "erealty": {
    "platform": "web",
    "productUrl": "https://staging.example.nawy.com",
    "figmaLinks": ["https://www.figma.com/design/…"],
    "state": "live-no-system",
    "gallery": { "enabled": true, "access": "Tech Playground, admins" },
    "prefix": "Er"
  }
}
```

| Key | Meaning |
|---|---|
| `platform` | `web`, `mobile` or `both` |
| `productUrl` | staging or production address to look at real screens (optional) |
| `figmaLinks` | existing Figma files, read-only sources for `scan` and `system` |
| `state` | `live-with-system`, `live-no-system`, `not-launched` or `revamp`: picks the path |
| `gallery` | whether to add the in-app design-system gallery page, and who may see it |
| `prefix` | the component prefix agreed in `library` (`Ims`, `Er`) |

The frontend repo and the design artifact link stay in `productFlow.<product>.frontendRepo` and `designArtifact`.
