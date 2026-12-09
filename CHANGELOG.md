# Changelog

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
