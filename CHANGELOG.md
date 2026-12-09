# Changelog

## 2.0.1 — 2026-12-09

Hardening after the first test pass. No setup rerun needed.

- Safety hook in both plugins (`hooks/hooks.json`, `scripts/guard.mjs`): blocks `gh pr merge`, PR approvals, pushes
  to protected branches, merging staging/test/testing into a feature branch, and `vercel deploy`.
- `end` shows a summary and waits for a yes before pushing, opening PRs or messaging; `start` files a new Jira story
  only on a yes; `uat-end` asks before returning a story.
- `dev-flow.mjs`: `--help` works without a workspace; `sql` runs in a read-only transaction; warns when a copy's
  `.env` is not git-ignored. `ims-cron-locks.sh` fails when it finds no job keys or cannot set a lock.
- Setup is idempotent: merges config, never overwrites shortcuts or the workspace `AGENTS.md`, skips questions the
  other setup answered; product setup is the entry for new people and offers dev setup; `start` refreshes the
  workspace scripts after a plugin update.
- Profiles from merged-PR data (last 60 days): per-repo `reviewers`; ims-ai PRs go to `testing` (reviewer
  mabdussalam); E-realty reviewers okashoon / AnasKhaled7 / MoKamall. Unconfirmed items marked "CONFIRM WITH OWNER".
- Descriptions sharpened so setup, story/start, end/publish, uat-start and standup route correctly.
- README: one repo, one marketplace (`nawy`), two plugins; zero to working in the first 10 lines; Update and
  Add your own skill sections.

## 2.0.0 — 2026-12-09

One private marketplace, `nawy`, replacing the public `nawy-dev-flow` (1.1.0) and `nawy-product-review` (1.0.0).

**nawy-dev-flow**
- Skills renamed under the plugin namespace: `/nawy-dev-flow:setup`, `start`, `end`, `uat-start`, `uat-end`,
  `health` (were `/dev-setup`, `/dev-start`, …). Personal shortcuts with your own prefix replace the old names.
- Per-person settings move to `~/.claude/nawy/config.json`; each product workspace keeps its `dev-flow.json`.
- Product profiles: IMS (inventory frontend/backend, listing backend for migrations, brochure-extractor) and E-realty
  (erealty-backend, 3d-model-building, nawy-suite-mobile; ER tickets only), with branch flows and reviewers.
- New: `conventions` (read the repo's rules and design system first), `db` (local copy or read-only tunnel, SRE Bot
  access, safe tunnel checks), `diagnose` (root cause before any fix). IMS cron-lock start guard script.
- `end`: PRs now carry the story link, how to test and screenshots; large diffs are offered a split.

**nawy-product-flow** (new; absorbs nawy-product-review)
- `setup`, `story` (Jira filing), `ideate`, `prd`, `design` (repo design system + Nawy artifact style), `review`
  (weekly review deck, from product-review), `standup`, `monthly-review`, `qbr`, `roadmap`, `demo-video` (from
  product-demo-video), `publish` (PR to the shared product workspace site; the owner deploys).

**Third party** listed in the marketplace: ponytail, mattpocock-skills, impeccable.

Upgrading from 1.x: install from `nawy`, run `/nawy-product-flow:setup` and `/nawy-dev-flow:setup` once (they reuse
your existing workspace and `dev-flow.json`), then uninstall the old `nawy-dev-flow@nawy-dev-flow` and
`nawy-product-review@nawy-product-review`.
