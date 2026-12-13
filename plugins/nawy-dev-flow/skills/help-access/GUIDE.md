---
title: Access in one page
category: Help
who: Everyone
---
## What it does
A one-page summary of the access you need to build locally (GitHub, AWS, VPN, SSH key, database user, `.env` files): why each one, where you get it and how long it lasts. For a guided walk-through with checks, it points you to `access`.
## Use it when
- You want to know what access to ask for before day one
- You wonder what the SRE Bot is
- Your access "keeps expiring"
## Say
- "What access do I need?"
- "What is the SRE Bot?"
- "Why does my access keep expiring?"
## What you get
- One table in the chat: what, why, where, how long it lasts
- Quick fixes for the common "expired" cases
## Example
```text
You: why does my access keep expiring?

Claude:
| What          | Where you get it                 | Lasts      |
| Database user | SRE Bot /db-access               | 7 days     |
| AWS keys      | AWS access portal                | hours      |
| VPN           | SRE Bot /add-vpn-user            | until reset|
"Password expired" → /db-access again. VPN times out → on a Mac allow OpenVPN in Login Items; on Windows check another VPN or antivirus.
Want me to walk you through it with checks? Say "walk me through access".
```
## Steps
1. Shows the access table.
2. Explains the SRE Bot (a Slack app) in one line.
3. Lists the fixes for expired access.
4. Offers the guided `access` skill.
## Good to know
- Secrets never go in the chat; you paste them into the file Claude names.
- Not sure what your product needs → ask your tech lead.
