---
name: help-access
description: One-screen summary of the access a Nawy product person needs to build locally (GitHub, AWS, VPN, SSH key, database user, .env), where each comes from, and what to do when one expires. Use when someone asks "what access do I need", "where do I ask for access", "what is the SRE Bot", "why does my access keep expiring". For the guided step-by-step with checks, use the access skill.
---

# Access in one page

| What | Why you need it | Where you get it | Lasts |
|---|---|---|---|
| GitHub account in NawyRE | see and change the code | #discuss-infrastructure-devops (org invite), then SRE Bot `/repo-access` per repo | permanent |
| AWS user + role | only repos that use S3 / CodeArtifact | infra channel (invite), TEAM app for elevated roles | keys: hours |
| VPN (OpenVPN Connect) | reach non-prod databases | SRE Bot `/add-vpn-user` → `nawy-non-prod` | until reset |
| SSH key on bastions | tunnels to staging/testing DBs | SRE Bot add-SSH-key command; `/ssh-info <env>` for hosts | until removed |
| Database user | read/write staging data | SRE Bot `/db-access` → system, environment, Editor/ReadOnly | **7 days** |
| `.env` files | each app's settings and secrets | the repo's `.env.example` + your tech lead | until rotated |

- **SRE Bot** = a Slack app; open it from Apps in Slack's sidebar and type its `/` commands there.
- **Secrets never go in the chat.** You paste passwords into the file Claude names; Claude only checks key names.
- **Expired?** "password expired" → `/db-access` again; `ExpiredToken` → fresh AWS keys; VPN times out → on a Mac allow
  OpenVPN in Login Items, else `/add-vpn-user` again.

Guided, with checks of what you already have: "walk me through access" (the `access` skill).
Not sure which of these your product needs → ask your tech lead.
