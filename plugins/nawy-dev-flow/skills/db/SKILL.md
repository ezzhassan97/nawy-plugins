---
name: db
description: Guides database access for local work on Nawy repos - a local database copy (recommended), or a read-only tunnel to staging through the SSH bastion or the non-prod VPN - how to check a tunnel safely without locking the bastion, how to switch a worktree copy between local and staging, how to read data for a UAT check, and how a schema migration runs on the local database only. Use when the user asks about the database, tunnels, VPN, bastion, "no data", "connection refused", local MySQL, staging DB access, running a migration, or when start, setup or uat need the database. An expired password is the access skill.
---

# Database access

In plain words: the app you run on your laptop needs data to show. This skill connects it to one of two places:
**a local copy** of the database on your own computer (recommended: safe to play with, nobody else sees it) or **staging's
shared database** through a secure tunnel (real test data, but other people use it, so look, don't change). It also
fixes "no data" errors and is the only way a database structure change (a **migration**) is tried, locally.

Settings: the product's `dev-flow.json` (`tunnels`, `localDb`, `db`, `migrations`) and the profile's `databases`
(`../../profiles/<product>.json`). The person's choice: `db` in `~/.claude/nawy/config.json`. No `dev-flow.json` →
the `setup` skill first. No choice saved → ask: **local copy** (recommended) / staging tunnel / explain the difference.

## Check (what `start` and `setup` run, and "is my database OK?")

1. `node scripts/dev-flow.mjs doctor` from the workspace → every ✗ has its fix on the same line.
2. Local copy: `node scripts/dev-flow.mjs port <localDb.port>` → `free` → run `localDb.start` (the command for this
   computer's OS, `../../references/os.md`), check again.
3. Tunnels: `node scripts/dev-flow.mjs tunnels` (it checks only the local listener) → `up` / `started` / `FAILED`.
4. Proof: the backend's health route → 200, and a list page's calls return rows.
Tell the person in one line: `Database: local MySQL on 3307 ✓` or `Database: staging (tunnel 3308) ✓, read-only`.

## Rules (always)

- **Read-only on staging by default.** Data changes there go through the app's own screens. A direct INSERT/UPDATE
  on staging only for UAT data the screens can't make, shown to the user first. Never DDL on staging. Never prod.
- **Migrations run on the local database only.** Staging runs them itself when the PR is merged and deploys.
- **Never test a tunnel by connecting through it** (`nc -z`, a client that doesn't log in): staging MySQL counts each
  as a failed login and blocks the bastion after ~100 (error 1129). Check only the local listener:
  `node scripts/dev-flow.mjs port <port>` (Mac and Windows). `dev-flow.mjs` does exactly that.
- **No credentials in the chat or the repo.** Passwords live in the clone's `.env`; the person pastes them there.
  Read key names only (`sed -n 's/=.*//p' .env`).

## Access (the person does these; Claude never handles passwords)

Getting and renewing access (SSH key on the bastions, the VPN, the personal DB user that **expires every 7 days**,
the `.env` login) is the `access` skill (`../access/SKILL.md`, exact SRE Bot commands in
`../access/references/requests.md`). After a renewal the person pastes the new password into the main clone's `.env`; Claude
copies only the DB keys to the copies on staging. The bastion and database hosts come from `/ssh-info <env>`, the
tech lead or the `.env`, into `dev-flow.json` `tunnels`; never into the plugin.

## Option A: a local copy (recommended)

Same engine and version as staging (IMS: MySQL 8.4 on 127.0.0.1:3307, same `sql_mode`: Homebrew on a Mac, a Docker container on Windows, `../../references/os.md`). Filled from a
read-only dump of staging over the tunnel (`mysqldump --single-transaction --no-tablespaces`, big non-product tables
without rows), restored locally; refresh weekly or when needed. Before the first dump say the rough size and time
and get a yes. Before dumping, check the DB user's rights per table and column (`has_table_privilege`,
`has_column_privilege`; new rights can take minutes to apply): roles often hide personal-data columns, so a full dump
fails. Then copy the readable columns and fill hidden ones with placeholders (NULL, unique per row for unique columns,
`{}` for JSON, an enum's first value), which also keeps personal data off the laptop. The dump file is staging data: write it to the scratchpad (never inside a repo or `product-workspace/`), never
commit or share it, and move it to the Trash after the restore. Never dump production. Save `localDb` (port, start command for this OS) and point the
backend's DB keys at it in `repos[].env` (key names and local values only). New copies use it; safe to experiment,
and the only place migrations run. IMS Mongo has no local copy: all copies use the testing DocumentDB tunnel.

## Option B: tunnel to staging

`node scripts/dev-flow.mjs tunnels` opens each `tunnels` entry (SSH, VPN fallback). The copy's backend then reads
and writes shared staging data: keep it read-only in practice, and keep the start guards on (IMS cron locks) so a
local backend never runs scheduled jobs against staging.

## Switch a copy

Local ↔ staging: rewrite only the DB keys in `.worktrees/<folder>-backend/.env` (local values, or the main clone's
staging keys), restart that backend, say which database it now uses.

## Troubleshooting

| Symptom | Fix |
|---|---|
| No data, ECONNREFUSED on a tunnel port | `node scripts/dev-flow.mjs tunnels`; still FAILED → connect the VPN |
| "Password expired" / "Access denied" | DB user expired: request a new one from the SRE Bot (above) |
| "Permission denied (publickey)" | SSH key not on the bastion: re-add with the SRE Bot |
| Error 1129 "blocked because of many connection errors" | someone probed the tunnel; ask the tech lead / SRE to flush hosts; never probe again |
| Local DB down | its `start` command (Mac `brew services start mysql@8.4`, Windows `docker start local-mysql`) |
| After a restart (IMS) | start Redis (Mac `brew services start redis`, Windows `docker start local-redis`), then rerun `start` so cron locks are held before any backend |

## Reading data for UAT

`node scripts/dev-flow.mjs sql "SELECT …"` (needs `db` in dev-flow.json): SELECT only, with a LIMIT. The script
refuses anything else. Show results as a small table; never paste personal data (phones, emails, national IDs)
into reports: count or mask them.

## Migrations (only with the owner's yes, every time)

`node scripts/dev-flow.mjs add <folder> <migrations.repo>` when onDemand; write it in `migrations.dir` in the format
of the newest ones, with a working `down`; run `migrations.up` on the local database, then `down` and `up` again to
prove the undo. No `migrations.up` in dev-flow.json (e.g. no local DB) → stop: the tech lead writes and runs it.
