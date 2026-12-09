---
title: Get access
category: Access and data
who: Everyone
---
## What it does
Walks you through every access you need to run a Nawy repo on your laptop: GitHub, AWS, VPN, the SSH key, the database user and the `.env` files. It first checks what you already have, then tells you exactly what to type and where, one step at a time.
## Use it when
- You can't clone a repo ("Repository not found", 403)
- Your database password expired (it does every 7 days)
- The VPN connects and then times out
- Setup or start stopped on missing access
## Say
- "Walk me through access"
- "My DB password expired"
- "Which bot command gets me VPN access?"
## What you get
- A checklist in the chat: done ✓ / to do – / can't tell ?
- The exact SRE Bot command or Slack message for each missing item
- After each step, a re-check that it now works
## Example
```text
You: walk me through access for IMS

Claude: Your access today
| # | Access               | Status |
| 1 | GitHub login         | ✓      |
| 2 | NawyRE repo access   | ✓      |
| 4 | VPN client + profile | –      |
| 6 | Database user        | – (expired: "password has expired") |
| 7 | .env files           | ✓      |
Next, the database user: open SRE Bot in Slack and type /db-access
→ pick the system, the non-prod environment, Editor, a reason.
Paste the new password into the backend's .env (key DB_PASSWORD), then tell me "done".
```
## Steps
1. Runs read-only checks and shows the checklist.
2. Picks the next missing item and says in one line why you need it.
3. Tells you exactly what to type and where (usually the SRE Bot in Slack).
4. Waits while you do it, then checks again.
5. Repeats until everything needed is ✓, then runs the setup doctor.
## Good to know
- Claude never sends the bot commands or messages for you, and never sees passwords.
- Not sure your product needs AWS or the VPN? Ask your tech lead; the rest is marked "not needed".
- The one-page summary is `help-access`; database mechanics are in `db`.
