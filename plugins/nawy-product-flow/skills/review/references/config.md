# review.json: one product's review settings

The review skill writes it on first use; the user can edit it any time. Who you are, the Jira site and the GitHub
account come from `~/.claude/nawy/config.json`; this file holds only what is specific to the product's review. It is
never deployed.

```
<workspace>/outputs/reviews/
  review.json               this file
  site/                     what gets deployed: index.html, shared/, brand/, history/, reviews/<id>/
  work/                     working files: storyboards, grids, stills, raw screenshots (never deployed)
```

`<workspace>`: `../../../references/workspace-layout.md`. Find it at `<workspace>/outputs/reviews/review.json`; an
older `<productWorkspace>/reviews/<product>/review.json` is used where it is (never moved without asking). None →
first run (the review skill, step 0).

## Format

```json
{
  "product": { "name": "Inventory Management System", "short": "IMS", "tagline": "Single place for real estate data ingestion" },
  "presenter": "Ezz Hassan",
  "jira": {
    "cloudId": "<from the config: jira.cloudId>",
    "siteUrl": "https://nawy.atlassian.net",
    "project": "IMS",
    "issueTypes": ["Story", "Task"],
    "assignees": [],
    "statuses": {
      "released": ["Released", "Done"],
      "testing": ["Ready For Testing", "In Testing", "Ready for Re-test"],
      "uat": ["Product UAT", "Ready for Deployment"],
      "progress": ["In Progress", "Code Review", "Ready For Staging", "Returned for Fix", "Re-Open"],
      "next": ["To Do"]
    }
  },
  "github": {
    "via": "gh",
    "account": "<work GitHub login>",
    "repos": ["<org>/<product>-frontend", "<org>/<product>-backend"],
    "people": ["<github-login>", "<github-login>"]
  },
  "links": { "production": "https://…", "staging": "https://…" },
  "video": { "renderer": "swift" }
}
```

| Key | Meaning |
|---|---|
| `product.name`, `short`, `tagline` | the cover's title, the short name (menu, link, "Open in …"), the cover's subtitle |
| `presenter` | the name on every cover |
| `jira.cloudId`, `siteUrl`, `project` | the Atlassian site and the project key |
| `jira.issueTypes` | which issue types count (never sub-tasks) |
| `jira.assignees` | account ids whose work counts; empty = the whole project |
| `jira.statuses` | which Jira statuses feed each section; a status in none of them is left out (Open, On-hold, Cancelled …) |
| `github.via` | `gh` (GitHub command-line tool), `connector` (Claude's GitHub connector) or `none` (Jira only) |
| `github.account` | with `gh`: the account that sees these repos; run gh with `GH_TOKEN=$(gh auth token --user <account>)` in the same shell, never `gh auth switch` (default: the config's `github.account`) |
| `github.repos`, `people` | the repos to read, and whose merged PRs count (GitHub logins) |
| `links.production`, `staging` | the product's addresses, for the "Open in …" buttons; empty = no button |
| `video.renderer` | `swift` (Mac) or `node` (any computer), for the demo-video skill |

## First run

1. Ask in one message (recommended first): the product's cover name, short name and tagline; which Jira statuses feed
   each section (propose from the project's statuses as a table); whose work counts (the whole project / some people);
   the repos and the squad's GitHub logins (propose from who merged PRs in the last 60 days); production and staging
   links; a PDF of past reviews (optional, goes to `site/history/past-reviews.pdf` as the first menu entry).
2. Copy `assets/site/` (next to the skill's SKILL.md) to `<workspace>/outputs/reviews/site/`, make `work/`,
   fill `{{PRODUCT}}`, `{{SHORT}}`, `{{TAGLINE}}`, `{{PRESENTER}}` in `site/index.html`, write `review.json`.
3. Offer the quick test review (SKILL.md, Quick mode).
