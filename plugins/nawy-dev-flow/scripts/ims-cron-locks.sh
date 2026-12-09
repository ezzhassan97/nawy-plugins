#!/bin/sh
# IMS start guard: hold every scheduled job's Redis leader lock on the LOCAL Redis, so a backend started on this Mac
# never runs the cron jobs against shared staging data. Run from the workspace: sh scripts/ims-cron-locks.sh <backend clone>
# Exit 1 = locks not held: do not start the backend.
clone=${1:-ims-backend}
enum="$clone/src/redis/redis-key.enum.ts"
redis-cli ping >/dev/null 2>&1 || { echo "FAILED: local Redis is not running (brew services start redis)"; exit 1; }
[ -f "$enum" ] || { echo "FAILED: $enum not found"; exit 1; }
n=0
keys=0
for key in $(sed -n '/enum REDIS_JOB_KEY/,/}/p' "$enum" | grep -oE "'[A-Z_]+'" | tr -d "'"); do
  [ "$key" = CRON_LEADER ] && continue
  keys=$((keys + 1))
  ttl=$(redis-cli ttl "CRON_LEADER-$key")
  case "$ttl" in -2|-1|[0-9]*) ;; *) echo "FAILED: redis-cli ttl CRON_LEADER-$key returned '$ttl'"; exit 1 ;; esac
  # missing (-2) or under a day left -> hold it for 7 days
  if [ "$ttl" -eq -2 ] || { [ "$ttl" -ge 0 ] && [ "$ttl" -lt 86400 ]; }; then
    [ "$(redis-cli set "CRON_LEADER-$key" local-dev-hold EX 604800)" = OK ] || { echo "FAILED: could not hold CRON_LEADER-$key"; exit 1; }
    n=$((n + 1))
  fi
done
# no job keys read = the enum moved or changed shape: nothing is guarded, so don't claim it is
[ "$keys" -gt 0 ] || { echo "FAILED: no job keys found in $enum (REDIS_JOB_KEY enum changed?)"; exit 1; }
echo "cron locks: held $keys (renewed $n)"
