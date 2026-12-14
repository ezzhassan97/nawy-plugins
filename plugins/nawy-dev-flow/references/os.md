# Mac or Windows: the commands that differ

Only what depends on the computer is here; everything else in the plugins is the same on both. Detect once per session,
before the first command from this table: `uname -s` → `Darwin` = **Mac**, `MINGW…` / `MSYS…` / `CYGWIN…` = **Windows**
(Claude Code runs its shell in Git Bash there), anything else = Linux (use the Mac column, with the Linux package manager
instead of `brew`). Then use that column only, and say which one in one line ("This is a Windows PC, so …").

## Installing tools

The person runs installers that ask for the computer's password (Mac) or an admin "Yes" (Windows) themselves; Claude
never sees a password. A `winget` id it can't find → `winget search <name>` and pick the publisher's own.

| Tool | Mac | Windows |
|---|---|---|
| The installer | Homebrew: the one-line command from https://brew.sh, pasted into Terminal | `winget` (built in on Windows 10/11; else "App Installer" from the Microsoft Store) |
| git (+ Git Bash on Windows) | `xcode-select --install` | `winget install --id Git.Git -e` |
| Node.js 18+ | `brew install node` | `winget install --id OpenJS.NodeJS.LTS -e` |
| Python 3 | `brew install python` (command `python3`) | `winget install --id Python.Python.3.12 -e` (command `python`) |
| gh (GitHub) | `brew install gh` | `winget install --id GitHub.cli -e` |
| jq | `brew install jq` | `winget install --id jqlang.jq -e` |
| Yarn | `corepack enable` | `corepack enable` (in a terminal opened as administrator) |
| Docker | `brew install --cask orbstack` (lighter) | `winget install --id Docker.DockerDesktop -e` (needs WSL 2; it offers to turn it on) |
| OpenVPN Connect | `brew install --cask openvpn-connect` | `winget install --id OpenVPNTechnologies.OpenVPNConnect -e` |
| AWS CLI | `brew install awscli` | `winget install --id Amazon.AWSCLI -e` |
| ffmpeg (video frames) | `brew install ffmpeg` | `winget install --id Gyan.FFmpeg -e` |

After a `winget` install, open a new terminal (or restart Claude Code) so the new command is on the PATH.

## Local databases

| | Mac | Windows |
|---|---|---|
| Local MySQL (same version and `sql_mode` as staging) | `brew install mysql@8.4`; port in `my.cnf`; start `brew services start mysql@8.4` | Docker: `docker run -d --name local-mysql --restart unless-stopped -p 127.0.0.1:<port>:3306 -e MYSQL_ALLOW_EMPTY_PASSWORD=yes mysql:8.4 --sql-mode="<staging's>"`; start `docker start local-mysql` |
| Local PostgreSQL (same major version as staging, e.g. 18) | `brew install postgresql@18`; start `brew services start postgresql@18` | `winget install --id PostgreSQL.PostgreSQL.18 -e` (the person runs it: it asks an admin "Yes" and a password for the `postgres` user); a Windows service `postgresql-x64-18` that starts with the PC; start `net start postgresql-x64-18` in an admin PowerShell |
| Local Redis | `brew install redis`; start `brew services start redis` | `docker run -d --name local-redis --restart unless-stopped -p 127.0.0.1:6379:6379 redis:7`; start `docker start local-redis` |
| Local Redis without Docker | — | Redis 7 in WSL: `wsl --install -d Ubuntu`, then `wsl -d Ubuntu -u root sh -c "apt-get update && apt-get install -y redis-server"`; start `wsl -d Ubuntu -u root service redis-server start`. WSL stops an idle distro (and Redis with it), so use a start guard that starts it and keeps WSL awake (`scripts/redis-wsl-up.sh`, with the CMS profile) |
| Dump staging / restore locally | `mysqldump` / `mysql` on the Mac (from `mysql@8.4`) | the same commands inside the container: `docker exec local-mysql mysqldump -h host.docker.internal -P <tunnel port> …` and `docker exec -i local-mysql mysql … < <dump>` (the container reaches the tunnel through `host.docker.internal`) |
| After a restart | `brew services` restarts them | Docker Desktop must be running; `--restart unless-stopped` brings the containers back |

`dev-flow.json` values that differ (`localDb.start`, a `startGuards[].run`) can be `{"mac": "…", "windows": "…"}`;
`dev-flow.mjs` picks the one for the computer it runs on. Setup writes the pair when the profile has one.

## Checks

| | Mac | Windows |
|---|---|---|
| Is a local port listening (never connect through a tunnel to check) | `node scripts/dev-flow.mjs port <port>` (both), or `lsof -nP -iTCP:<port> -sTCP:LISTEN` | `node scripts/dev-flow.mjs port <port>`, or `netstat -ano \| grep ":<port> .*LISTENING"` |
| Open a file or page | `open <file>` | `start "" <file>` |
| Google Drive desktop files | `~/Library/CloudStorage/GoogleDrive-<account>/` | a drive letter, usually `G:/My Drive/` |

## VPN (OpenVPN Connect)

| | Mac | Windows |
|---|---|---|
| Install | see the table above, or openvpn.net → Download → macOS | see the table above, or openvpn.net → Download → Windows |
| Let it run | System Settings → General → Login Items & Extensions → Allow in the Background → turn on OpenVPN | nothing to allow; it sits in the system tray (arrow next to the clock). The first connect may ask an admin "Yes" for its network driver |
| Times out after connecting | the background permission above, then `/add-vpn-user` again | another VPN or antivirus blocking it, then `/add-vpn-user` again |
