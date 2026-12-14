# Changelog

## 2.6.2 — 2026-12-14

Update: `/plugin marketplace update nawy`, then `/reload-plugins`.

- Windows fixes from a real Windows 11 setup (CMS): the VPN route check in `dev-flow.mjs` reads the network adapter's
  description, not its name (OpenVPN Connect's adapter is usually named "Local Area Connection", so the tunnel's VPN
  fallback never started). The hook that keeps UAT copies read-only runs on Node instead of `jq` and also catches
  Windows paths with backslashes. `references/os.md` adds a local PostgreSQL and Redis in WSL without Docker.

## 2.6.0 — 2026-12-13

Update: `/plugin marketplace update nawy`, then `/reload-plugins`.

- **Mac and Windows.** The plugins detect the computer they run on and change only what differs: installing tools
  (Homebrew on a Mac, `winget` on Windows), the local MySQL and Redis (Homebrew services or Docker containers), the
  VPN steps, frames from a screen recording (Swift or ffmpeg), the video renderer (always JavaScript on Windows).
  One table holds every difference: `references/os.md`.
- `dev-flow.mjs` works on Windows (in Git Bash): port and running-server checks use `netstat` there instead of `lsof`
  (before, every port looked free on Windows, so `end` could remove a copy whose server was still running), commands
  run in Git Bash, the VPN route check knows Windows adapters. New `node scripts/dev-flow.mjs port <port>` checks a
  local port the same way on both. `localDb.start` and `startGuards[].run` can be `{"mac": …, "windows": …}`.
- The safety hook also checks PowerShell commands on Windows.
- A GitHub check runs the scripts and a full start → end cycle on a Mac and on Windows for every change.

## 2.5.3 — 2026-12-12

Update: `/plugin marketplace update nawy`, then `/reload-plugins`.

- `end` asks whether to keep the copies, and ends with an optional tip: open a session in the copy and type
  `/steward` so Claude answers the tech lead's comments and fixes failed checks while you wait. It never merges;
  conflicts and product questions stay with the reviewer and you.

## 2.5.2 — 2026-12-12

Update: `/plugin marketplace update nawy`, then `/reload-plugins`.

- Uses Claude Code's own tools where they fit: `setup` runs the built-in `doctor` check after the tool check, and
  `help` points to `/doctor` when something isn't working; `standup` offers a daily run with `/schedule` (or the
  desktop app's Scheduled tasks); both `improve-flow` skills write a brand-new skill with `skill-creator`.

## 2.5.1 — 2026-12-11

Update: `/plugin marketplace update nawy`, then `/reload-plugins`.

Fixes from running the five new skills on real IMS cases (read-only):
- `sprint-plan` checks the board first: IMS's board is Kanban, so it plans the next monthly release instead of a
  sprint, counts tickets done per 2 weeks when there are no points, skips the Friday–Saturday weekend, and moves
  tickets with the right Jira action.
- `bug-report` files production bugs as IMS's "Production Bug" type and its duplicate search no longer misses near
  matches.
- Filing to Jira uses the connector's current `fields` format (Code Reviewer, due date, release); the old format is
  refused.
- `meeting-notes` turns "by Sunday" into a real date, asks when a name matches several people, and fills the Jira
  column after filing. `status-update` judges by the epic's tickets, not the epic's status, trusts a PR already in
  production over a stale Jira status, defines on track / at risk / late, and writes WhatsApp-ready bold.
- `research`: clear strength and ranking rules, "signals" for small samples, deeper competitor pages, blocked sites
  marked "not verified".
- `analytics` also answers usage questions (who opened, clicked or used a feature) from Mixpanel.
- All new skills work before `setup` (they ask the product), and save into the same product-workspace folders.

## 2.5.0 — 2026-12-11

Update: `/plugin marketplace update nawy`, then `/reload-plugins`.

- One start for everyone: `/nawy-product-flow:setup` now also asks your GitHub account and NawyRE access and how you
  like answers (language, short or detailed, plain or technical, saved to your `~/.claude/CLAUDE.md` on yes), saves
  your shortcut prefix, and hands over to the dev and design setups. `/nawy-product-flow:help` is the hub: every
  command in full, plus where the dev and design help live and the guide site.
- New product skills: `meeting-notes` (decisions and action items, Jira tasks on yes), `bug-report` (one bug, duplicate
  check first), `sprint-plan` (goal and scope that fit capacity), `status-update` (one topic for one audience),
  `research` (user feedback themes and competitor comparison).
- `review` (product) is now `weekly-review`, so it no longer clashes with the dev `review` (code check). The old name
  stays one release and points to the new one.
- Clearer triggers so skills don't compete: the three `help` and three `setup` skills, the two `improve-flow` skills
  (product + design lessons vs building lessons), `ai-audit` vs `ai-opportunities`, `uat-start` vs `bug-scan`, `db` vs
  `access`.
- Dev setup checks Yarn, and the MySQL client and Redis when your database choice needs them; its help shortcut is
  `<prefix>-dev-help` (no clash with the product one).
- Design skills say where their PR goes: through `nawy-dev-flow:end`, into the product's PR branch.
- Guide site rebuilt as one simple page, organised like a skills catalogue, live at
  https://nawy-product-plugins.vercel.app

## 2.4.1 — 2026-12-11

Update: `/plugin marketplace update nawy`, then `/reload-plugins`.

- Every plugin's `help` and `setup` now start by saying in plain words what the plugin is for and what it can do,
  and show the three Nawy plugins side by side (product, dev, design) with where to start each.

## 2.4.0 — 2026-12-11

Update: `/plugin marketplace update nawy`, `/plugin install nawy-design-flow@nawy`, then `/reload-plugins`.

- New plugin `nawy-design-flow`: design without a designer, packaged from IMS-2561 (IMS design system unification).
  Skills `setup` (onboarding), `help`, `scan` (read-only baseline and 0–100 score), `system` (the ONE design
  artifact, Design System page first), `library` (tokens, theme, shared raw and entity components, login, shell,
  home, optional gallery), `guard` (repo skill, AGENTS.md section, design check, Stop hook), `migrate` (pages onto
  the library, behaviour unchanged). React + MUI templates in `templates/react-mui/`; other stacks in
  `references/stacks.md`; the rules learned on IMS in `references/lessons.md`.
- `nawy-product-flow` `design` now designs screens only; its "system" and "audit" modes moved to
  `nawy-design-flow` (`system`, `scan`).
- Shared config: new `designFlow.<product>` keys (platform, product URL, Figma links, state, gallery, prefix).

## 2.3.0 — 2026-12-09

- New `release-check` (dev flow): after a release, checks each released story on production in the browser,
  read-only; on a yes moves passed stories to Done, files a Production Bug on a failed one. New optional
  `dev-flow.json` keys: `prod.app`, `jira.statuses.released`, `jira.statuses.done`.

## 2.2.0 — 2026-12-09

Update: `/plugin marketplace update nawy`, then `/reload-plugins`. No setup rerun needed.

- `learn` is now `improve-flow` in both plugins (same job: a lesson from a session becomes a PR to this repo).
- Every skill reviewed: clearer openings (`workspace`, `db`, `quarter-plan` vs `qbr` and other neighbours), failure
  and stop cases added, "Ready for Deployment" never counted as released, `db` gained a Check section.
- Every skill has a `GUIDE.md` (what it does, when, what to say, what you get, an example, steps).
- Reference site: `site/index.html`, built by `node scripts/build-site.mjs` from the skills and guides; rebuilt by a
  GitHub Action on every merge to `main`; `validate.sh` fails when it is stale.

## 2.1.0 — 2026-12-09

New skills in both plugins; marketplace and both plugins at 2.1.0. No setup rerun needed: run a setup again only to
use the new folder layout or Jira defaults (it keeps your existing paths). Update: `/plugin marketplace update nawy`,
then `/reload-plugins`.

**nawy-dev-flow**
- `setup` rewritten for any Nawy product and a blank Mac: machine check (`scripts/machine-check.sh`) with guided,
  ask-first installs (Homebrew, git, Node, Python, gh, jq, OpenVPN, Docker only if needed); repos discovered with
  `gh`; per repo base branch, PR branch and reviewer (or none); Jira defaults; guided tour at the end.
- New `access`: GitHub org + `/repo-access`, AWS user/role (TEAM app), `/add-vpn-user` + OpenVPN Connect, SSH key +
  `/ssh-info`, `/db-access` (7-day DB user), `.env`; a checklist of what is done and a "my access expired" table.
  Learned from the owner's own requests; unconfirmed items say "confirm with your tech lead". `db` links to it.
- New `workspace` (one folder layout per product, `references/workspace-layout.md`; tidy mode lists duplicates and
  acts only on yes), `review` (conventions + /code-review + spec check + /simplify + /security-review + verification;
  `end` runs it before every PR), `bug-scan`, `bug-fix`, `architecture`, `ai-audit` (live prices only), `learn`,
  `help`, `help-dev`, `help-pr`, `help-access`, `help-claude`.
- `start` / `end`: base branch, PR branch and reviewers read per repo from `dev-flow.json`, nothing product-specific
  assumed; `[]` reviewers = PR without reviewer and no message. Jira tickets use `jira.defaults` (due = creation + 7
  days, release and epic asked).
- Outputs move to `<product>/product-workspace/outputs/<type>/` (health, bugs, uat, code-reviews, architecture,
  ai-audit). Profiles gain an `access` block.
- `scripts/validate.sh` also checks every file a skill points to exists.

**nawy-product-flow**: see [docs/skills-product-flow.md](docs/skills-product-flow.md).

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
