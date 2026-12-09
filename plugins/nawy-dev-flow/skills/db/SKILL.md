---
name: db
description: Guides database access for local work on Nawy repos - a local database copy (recommended), or a read-only tunnel to staging through the SSH bastion or the non-prod VPN - how to request access from the SRE Bot, how to check a tunnel safely without locking the bastion, how to switch a worktree copy between local and staging, how to read data for a UAT check, and how a schema migration runs on the local database only. Use when the user asks about the database, tunnels, VPN, bastion, "no data", "connection refused", "password expired", local MySQL, staging DB access, running a migration, or when start, setup or uat need the database.
---

# Database access

Settings: the product's `dev-flow.json` (`tunnels`, `localDb`, `db`, `migrations`) and the profile's `databases`
(`../../profiles/<product>.json`). The person's choice: `db` in `~/.claude/nawy/config.json`.

## Rules (always)

- **Read-only on staging by default.** Data changes there go through the app's own screens. A direct INSERT/UPDATE
  on staging only for UAT data the screens can't make, shown to the user first. Never DDL on staging. Never prod.
- **Migrations run on the local database only.** Staging runs them itself when the PR is merged and deploys.
- **Never test a tunnel by connecting through it** (`nc -z`, a client that doesn't log in): staging MySQL counts each
  as a failed login and blocks the bastion after ~100 (error 1129). Check only the local listener:
  `lsof -iTCP:<port> -sTCP:LISTEN`. `dev-flow.mjs` does exactly that.
- **No credentials in the chat or the repo.** Passwords live in the clone's `.env`; the person pastes them there.
  Read key names only (`sed -n 's/=.*//p' .env`).

## Access (the person does these; Claude never handles passwords)

From the **SRE Bot** in Slack:
1. **SSH key on the bastions**: Claude makes one if missing (`ssh-keygen -t ed25519 -C "<name> laptop" -N "" -f
   ~/.ssh/id_ed25519`, with their OK) and shows the public key (`cat ~/.ssh/id_ed25519.pub`, safe to share); they add
   it with the bot. "Permission denied (publickey)" from `ssh -o BatchMode=yes <bastion> true` → not added yet.
2. **A personal staging DB user** (IMS: Database Access → System Listing, Environment Staging, Editor/DML). It
   **expires every 7 days** ("Your password has expired") → request again, paste the new password into the main
   clone's `.env` (`DB_PASSWORD`); Claude copies the DB keys to copies on staging.
3. **The VPN** (OpenVPN Connect, non-prod profile): used automatically when the bastion is down.
The bastion and database hosts come from the tech lead or the `.env`, into `dev-flow.json` `tunnels`; never into the
plugin.

## Option A: a local copy (recommended)

Same engine and version as staging (IMS: Homebrew `mysql@8.4` on 127.0.0.1:3307, same `sql_mode`). Filled from a
read-only dump of staging over the tunnel (`mysqldump --single-transaction --no-tablespaces`, big non-product tables
without rows), restored locally; refresh weekly or when needed. Save `localDb` (port, start command) and point the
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
| Local DB down | its `start` command (`brew services start mysql@8.4`) |
| After a Mac restart (IMS) | `brew services start redis`, then rerun `start` so cron locks are held before any backend |

## Reading data for UAT

`node scripts/dev-flow.mjs sql "SELECT …"` (needs `db` in dev-flow.json): SELECT only, with a LIMIT.

## Migrations (only with the owner's yes, every time)

`node scripts/dev-flow.mjs add <folder> <migrations.repo>` when onDemand; write it in `migrations.dir` in the format
of the newest ones, with a working `down`; run `migrations.up` on the local database, then `down` and `up` again to
prove the undo. No `migrations.up` in dev-flow.json (e.g. no local DB) → stop: the tech lead writes and runs it.
