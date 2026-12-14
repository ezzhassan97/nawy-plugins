#!/bin/sh
# nawy-dev-flow start guard (Windows, CMS profile): makes sure the local Redis (WSL Ubuntu) answers on localhost:6379 before a
# backend starts, so the backend's scheduled jobs use this PC's Redis and never a shared one.
up() { node -e "const s=require('net').connect(6379,'127.0.0.1');s.on('connect',()=>process.exit(0));s.on('error',()=>process.exit(1));setTimeout(()=>process.exit(1),1500)"; }
up && { echo "redis: up"; exit 0; }
wsl.exe -d Ubuntu -u root service redis-server start >/dev/null 2>&1
# WSL stops an idle distro; a sleeping process keeps it (and Redis) running until the PC restarts.
(nohup wsl.exe -d Ubuntu -u root sleep infinity >/dev/null 2>&1 &)
for i in 1 2 3 4 5 6 7 8 9 10; do up && { echo "redis: started"; exit 0; }; sleep 1; done
echo "redis: NOT reachable on 6379 - run: wsl -d Ubuntu -u root service redis-server start" >&2
exit 1
