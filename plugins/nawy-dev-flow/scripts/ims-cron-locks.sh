#!/bin/sh
# IMS start guard: hold every scheduled job's Redis leader lock on the LOCAL Redis, so a backend started on this Mac
# never runs the cron jobs against shared staging data. Run from the workspace: sh scripts/ims-cron-locks.sh <backend clone>
# Exit 1 = locks not held: do not start the backend.
clone=${1:-ims-backend}
enum="$clone/src/redis/redis-key.enum.ts"
redis-cli ping >/dev/null 2>&1 || { echo "FAILED: local Redis is not running (brew services start redis)"; exit 1; }
[ -f "$enum" ] || { echo "FAILED: $enum not found"; exit 1; }
n=0
for key in $(sed -n '/enum REDIS_JOB_KEY/,/}/p' "$enum" | grep -oE "'[A-Z_]+'" | tr -d "'"); do
  [ "$key" = CRON_LEADER ] && continue
  ttl=$(redis-cli ttl "CRON_LEADER-$key")
  # missing (-2) or under a day left -> hold it for 7 days
  if [ "$ttl" -eq -2 ] || { [ "$ttl" -ge 0 ] && [ "$ttl" -lt 86400 ]; }; then
    redis-cli set "CRON_LEADER-$key" local-dev-hold EX 604800 >/dev/null && n=$((n + 1))
  fi
done
echo "cron locks: held (renewed $n)"
