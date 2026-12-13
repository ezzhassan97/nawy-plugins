---
title: Connect to data
category: Access and data
who: Everyone
---
## What it does
The app you run on your laptop needs data to show. This connects it either to a local copy of the database on your computer (safe to play with) or to staging's shared database through a secure tunnel (look, don't change). It also fixes "no data" errors and runs database structure changes, but only on your local copy.
## Use it when
- Your local app shows no data or "connection refused"
- You want a safe local copy to experiment on
- You want to switch your copy between local and staging data
- A story needs a database structure change (a migration)
## Say
- "Why is there no data in my copy?"
- "Switch my filters copy to the local database"
- "Set up a local copy of the database"
## What you get
- A one-line answer like `Database: local MySQL on 3307 ✓`
- A fix for the error you hit, from a short troubleshooting table
- Read-only data checks as small tables, with personal data masked
## Example
```text
You: my IMS copy shows no units, ECONNREFUSED

Claude: Checking (without connecting through the tunnel, to avoid locking it):
  doctor: ✗ tunnel 3308 (staging MySQL) — not listening
  tunnels: FAILED — connect the VPN
Please connect OpenVPN (nawy-non-prod), then say "done".
...
  tunnels: tunnel 3308 (staging MySQL): up via VPN
  backend health 200 · units list returns rows ✓
Database: staging (tunnel 3308) ✓, read-only
```
## Steps
1. Reads your setup to see which database your copy uses.
2. Runs the safe checks: the setup doctor, the local listener, the tunnels.
3. Fixes what it can (starts the local database, reopens a tunnel) or tells you the one step you need.
4. Proves it: the backend answers and a list page returns rows.
5. Tells you in one line which database you are on now.
## Good to know
- Staging is read-only by default; production is never touched.
- Migrations run only on your local copy, and only with the owner's yes each time.
- It never tests a tunnel by connecting through it (that can lock everyone out).
- Expired password or missing access → `access`.
