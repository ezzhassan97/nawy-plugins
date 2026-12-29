#!/bin/bash
# IMS cloud environment: databases, packages and helper commands. Holds no key, real password or company data.
set -u
mkdir -p /opt/ims/standin/packages/nawy-auth/{types,utilities} ~/.claude

cat > /opt/ims/compose.yml <<'E'
services:
  mysql:
    image: mysql:8.4
    environment: {MYSQL_ROOT_PASSWORD: local}
    ports: ['127.0.0.1:3307:3306']
  mongo:
    image: mongo:6.0
    ports: ['127.0.0.1:27017:27017']
E

# ims-db up: start everything. ims-db new NAME: a fresh database from the saved table structure. ims-db drop NAME: remove it.
cat > /usr/local/bin/ims-db <<'E'
#!/bin/bash
set -eu
C="docker compose -p ims -f /opt/ims/compose.yml"
sql() { $C exec -T -e MYSQL_PWD=local mysql mysql -h127.0.0.1 -uroot "$@"; }
case "${1:-}" in
  up)
    docker info >/dev/null 2>&1 || { nohup dockerd >/var/log/dockerd.log 2>&1 & }
    for _ in $(seq 30); do docker info >/dev/null 2>&1 && break; sleep 1; done
    $C up -d --quiet-pull
    service redis-server start >/dev/null
    for _ in $(seq 60); do sql -e 'select 1' >/dev/null 2>&1 && { echo ready; exit 0; }; sleep 2; done
    echo "MySQL did not start" >&2; exit 1 ;;
  new)
    n="${2:?name}"; f="${3:-$(find / -path '*/nawy-listing-backend/scripts/cloud/schema.sql' -not -path '/proc/*' 2>/dev/null | head -1)}"
    [[ "$n" =~ ^[a-z0-9_]+$ ]] || { echo "use a-z, 0-9 and _" >&2; exit 1; }
    [ -s "$f" ] || { echo "schema.sql is missing" >&2; exit 1; }
    sql -e "create database $n"
    { echo 'set foreign_key_checks=0;'; cat "$f"; } | sql "$n"
    echo "$n is ready on 127.0.0.1:3307" ;;
  drop)
    [[ "${2:-}" =~ ^ims_[a-z0-9_]+$ ]] || { echo "name must start with ims_" >&2; exit 1; }
    sql -e "drop database if exists $2"
    $C exec -T mongo mongosh --quiet "$2" --eval 'db.dropDatabase().ok' >/dev/null
    echo "$2 removed from MySQL and Mongo" ;;
  *) echo "ims-db up | ims-db new NAME [schema.sql] | ims-db drop NAME" >&2; exit 1 ;;
esac
E
chmod +x /usr/local/bin/ims-db

# Stand-in for the private login package: every request is a test admin. It refuses to run in a deployed environment.
cd /opt/ims/standin
cat > package.json <<'E'
{"name":"@ums/nawy-auth","version":"3.5.2","main":"index.js","types":"index.d.ts","peerDependencies":{"@nestjs/common":"*","@nestjs/core":"*"}}
E
cat > index.js <<'E'
// LOCAL STAND-IN for the private login package. Every request is a test admin; no permission is checked.
const {SetMetadata, applyDecorators, Injectable} = require('@nestjs/common');
const {APP_GUARD} = require('@nestjs/core');
if (process.env.RUNTIME === 'cloud' || process.env.NODE_ENV === 'production') {
	throw new Error('The login stand-in must never run in a deployed environment');
}
const TEST_USER = {uid: 'test-admin', sub: 'test-admin', email: 'test.admin@example.com', name: 'Test Admin', isAdmin: true, groups: ['admin']};
const mark = () => applyDecorators(SetMetadata('nawy-auth-stand-in', true));
class StandInGuard {
	canActivate(context) {
		const request = context.getType() === 'http' ? context.switchToHttp().getRequest() : context.switchToWs().getClient();
		request.user = {...TEST_USER};
		return true;
	}
}
Injectable()(StandInGuard);
class WithPermissionsRequestOptionalService {
	async validateWithPermissions() { return true; }
}
Injectable()(WithPermissionsRequestOptionalService);
class NawyAuthModule {
	static forRoot() {
		return {module: NawyAuthModule, global: true, providers: [{provide: APP_GUARD, useClass: StandInGuard}, WithPermissionsRequestOptionalService], exports: [WithPermissionsRequestOptionalService]};
	}
}
Object.assign(exports, {AdminAuth: mark, UserAuth: mark, Public: mark, AuthModifier: mark, NawyAuthModule, WithPermissionsRequestOptionalService});
E
cat > index.d.ts <<'E'
import {DynamicModule} from '@nestjs/common';
type Mark = MethodDecorator & ClassDecorator;
export declare const AdminAuth: (options?: Record<string, unknown>) => Mark;
export declare const UserAuth: (options?: Record<string, unknown>) => Mark;
export declare const Public: () => Mark;
export declare const AuthModifier: (options?: Record<string, unknown>) => Mark;
export interface NawyAuthOptions {
	userPoolId?: string; adminPoolId?: string; systemName: string; s3JobsbucketName: string;
	redisConfig: {url: string; password: string}; syncConfig: {url: string; disableOnStartup?: boolean};
}
export declare class NawyAuthModule { static forRoot(options: NawyAuthOptions): DynamicModule; }
type PermissionQuestion = {and?: {permission?: string; level?: 'read' | 'write' | 'all'}[]; or?: {permission?: string; level?: 'read' | 'write' | 'all'}[]};
export declare class WithPermissionsRequestOptionalService { validateWithPermissions(question: PermissionQuestion, request?: any, optional?: boolean): Promise<any>; }
E
P=packages/nawy-auth
echo "exports.AccessLevels={Read:'read',Write:'write'};" > $P/types/access-levels.type.js
echo "export declare enum AccessLevels {Read='read',Write='write'}" > $P/types/access-levels.type.d.ts
echo "exports.STRATEGY_TYPE={ADMIN:'admin',USER:'user',JOKER:'joker',AUTHORIZE:'authorize'};" > $P/types/strategy.type.js
echo "export declare enum STRATEGY_TYPE {ADMIN='admin',USER='user',JOKER='joker',AUTHORIZE='authorize'}" > $P/types/strategy.type.d.ts
echo "exports.ResourceNameService=class ResourceNameService{};" > $P/utilities/resource-name.service.js
echo "export declare class ResourceNameService {}" > $P/utilities/resource-name.service.d.ts

# Builds the tables from the backend's own code, for when schema.sql isn't saved yet. Good enough to run the app, not to test a migration.
cat > /opt/ims/tables-from-code.js <<'E'
const [, , repo, database] = process.argv;
const {TypeormConfig} = require(repo + '/dist/config/typeorm.config.js');
const {DataSource} = require(repo + '/node_modules/typeorm');
const now = /^(CURRENT_TIMESTAMP|NOW)(\(\))?$/i;
(async () => {
	const ds = new DataSource({...TypeormConfig.getOrmConfig(), replication: undefined, host: '127.0.0.1', port: 3307, username: 'root', password: 'local', database, synchronize: false, migrationsRun: false});
	await ds.initialize();
	for (const c of ds.entityMetadatas.flatMap(m => m.columns)) {
		const type = String(c.type).toLowerCase();
		if (/simple|text|blob|json|geometry|point|polygon/.test(type)) c.default = undefined;
		if (!/timestamp|datetime/.test(type) || c.precision === 0) continue;
		const value = typeof c.default === 'function' ? c.default() : c.default;
		if (now.test(String(value ?? ''))) { c.precision ??= 6; c.default = () => `CURRENT_TIMESTAMP(${c.precision})`; }
		if (now.test(c.onUpdate ?? '')) c.onUpdate = `CURRENT_TIMESTAMP(${c.precision ?? 6})`;
	}
	const {upQueries} = await ds.driver.createSchemaBuilder().log();
	await ds.query('set foreign_key_checks=0');
	let links = 0;
	for (const {query, parameters} of upQueries) {
		const seen = new Set();
		const sql = query.replace(/, (UNIQUE )?INDEX `(\w+)` \([^)]*\)/g, (m, u, n) => (seen.has(n) ? '' : (seen.add(n), m))).replace(/\b(double|float)\(\d+\)/g, '$1');
		try { await ds.query(sql, parameters); } catch (e) { if (/foreign key/i.test(e.message)) links++; else console.error(e.message); }
	}
	const [{n}] = await ds.query('select count(*) n from information_schema.tables where table_schema=database()');
	console.log(`${n} tables built from code, ${links} links between tables left out`);
	await ds.destroy();
})().catch(e => { console.error(e.message); process.exit(1); });
E

# ims-packages DIR [MAIN]: installs one repository's packages without changing its files. With MAIN, the main clone of the
# same repository, unchanged packages are linked from there in seconds and take almost no disk.
cat > /usr/local/bin/ims-packages <<'E'
#!/bin/bash
set -eu
export PATH=/opt/node24/bin:$PATH YARN_ENABLE_TELEMETRY=0
r="$(realpath "$1")"; main="${2:-}"; name="$(basename "$r")"; d="/opt/ims/deps/$name"; log="/tmp/ims-install-$name.log"
floorplan() {
  (cd "$r" && node_modules/.bin/vite build -c libs/floorplan-3d/vite.config.mts && node_modules/.bin/tsc -p libs/floorplan-3d/tsconfig.lib.json) >> "$log" 2>&1
  rm -rf "${r:?}/node_modules/@nawy/floorplan-3d/dist"; mv "$r/libs/floorplan-3d/dist" "$r/node_modules/@nawy/floorplan-3d/"
}
if [ -n "$main" ] && [ -d "$main/node_modules" ] && cmp -s "$main/yarn.lock" "$r/yarn.lock" && cmp -s "$main/package.json" "$r/package.json"; then
  cp -al "$main/node_modules" "$r/node_modules"
  rm -rf "${r:?}/node_modules/.vite" "${r:?}/node_modules/.cache"
  if [ -d "$r/libs/floorplan-3d" ] && ! diff -rq "$main/libs/floorplan-3d" "$r/libs/floorplan-3d" >/dev/null; then floorplan; fi
  echo "$name: packages linked"; exit 0
fi
rm -rf "$d"; mkdir -p "$d"
cp -r "$r"/{package.json,yarn.lock,.yarnrc.yml,.yarn} "$d"
node -e 'const fs=require("fs"),[f,r]=process.argv.slice(1),p=JSON.parse(fs.readFileSync(f)),x=p.resolutions??={},d=p.dependencies;
  if(d["@ums/nawy-auth"])x["@ums/nawy-auth"]="file:/opt/ims/standin";
  if(d["@nawy/floorplan-3d"])x["@nawy/floorplan-3d"]="file:"+r+"/libs/floorplan-3d";
  fs.writeFileSync(f,JSON.stringify(p))' "$d/package.json" "$r"
(cd "$d" && node .yarn/releases/yarn-*.cjs install --no-immutable) > "$log" 2>&1 || { echo "$name failed, see $log" >&2; exit 1; }
rm -rf "${r:?}/node_modules"; mv "$d/node_modules" "$r/"
[ ! -d "$r/libs/floorplan-3d" ] || floorplan
echo "$name: packages installed"
E

# ims-open [FOLDER]: makes one IMS folder, laid out as on Ezz's Mac, next to the clones this session has in FOLDER:
# IMS/apps/{ims-frontend,ims-backend,listing-backend,ims-ai} and IMS/.worktrees for the copies.
cat > /usr/local/bin/ims-open <<'E'
#!/bin/bash
set -eu
from="$(realpath "${1:-$PWD}")"; ims="$from/IMS"; mkdir -p "$ims/apps"; missing=
link() { if [ -d "$from/$1" ]; then ln -sfn "$from/$1" "$ims/apps/$2"; else missing="$missing $1"; fi; }
link nawy-inventory-frontend ims-frontend; link nawy-inventory-backend ims-backend; link nawy-listing-backend listing-backend; link brochure-extractor ims-ai
cp /opt/ims/folder/AGENTS.md "$ims/"; ln -sfn AGENTS.md "$ims/CLAUDE.md"
mkdir -p "$ims/.claude" "$ims/scripts"; ln -sfn ~/.claude/skills "$ims/.claude/skills"
cp /opt/ims/folder/ims-worktree.sh "$ims/scripts/"; chmod +x "$ims/scripts/ims-worktree.sh"
ims-config "$ims"
echo "IMS folder: $ims"; ls "$ims/apps"
[ -z "$missing" ] || echo "not in this session yet:$missing"
E

# ims-install: installs the packages of the frontend, the backend and the listing backend.
cat > /usr/local/bin/ims-install <<'E'
#!/bin/bash
set -eu
. /opt/ims/copy.sh; pids=()
for n in ims-backend ims-frontend listing-backend; do [ -d "$root/apps/$n" ] && { ims-packages "$root/apps/$n" & pids+=($!); }; done
for p in "${pids[@]}"; do wait "$p"; done
E

# Shared by the commands below: finds the folder of the clones, and a copy's folders, ports and database.
cat > /opt/ims/copy.sh <<'E'
root="$PWD"; while [ "$root" != / ] && [ ! -d "$root/apps/ims-backend" ]; do root="$(dirname "$root")"; done
[ "$root" != / ] || { echo "run this in the IMS folder (ims-open makes it)" >&2; exit 1; }
copy() {
  [[ "$1" =~ ^[a-z0-9][a-z0-9-]*$ ]] || { echo "the name must be like new-filters" >&2; exit 1; }
  name="$1"; db="ims_${1//-/_}"; ports="$root/.worktrees/$1.ports.json"
  if [ -f "$ports" ]; then
    be="$root/.worktrees/$1-backend"; fe="$root/.worktrees/$1-frontend"
    bp=$(jq .backend "$ports"); fp=$(jq .frontend "$ports")
  elif [ "$1" = main ]; then
    be="$root/apps/ims-backend"; fe="$root/apps/ims-frontend"; bp=3000; fp=9000
  else echo "no copy named $1: scripts/ims-worktree.sh start $1 <branch>" >&2; exit 1; fi
  rp=$((6379 + bp - 3000))
}
halt() { fuser -k "$bp/tcp" "$fp/tcp" >/dev/null 2>&1 || true; [ "$rp" = 6379 ] || redis-cli -p "$rp" shutdown nosave >/dev/null 2>&1 || true; }
E

# Runs or undoes the migrations a branch adds in listing-backend, on one copy's database, with the IMS backend's own TypeORM.
cat > /opt/ims/migrate.js <<'E'
const [, , be, listing, database, way] = process.argv;
const {execFileSync} = require('child_process'), fs = require('fs'), path = require('path');
const req = require('module').createRequire(be + '/package.json');
const git = (...a) => execFileSync('git', ['-C', listing, ...a], {encoding: 'utf8'}).split('\n').filter(Boolean);
const dir = 'src/database/migrations';
const files = [...new Set([...git('diff', '--name-only', '--diff-filter=AM', 'origin/main', '--', dir), ...git('ls-files', '-o', '--exclude-standard', '--', dir)])].filter(f => /\/\d+-[^/]+\.ts$/.test(f)).sort();
if (!files.length) { console.log('this branch adds no migration'); process.exit(0); }
const ts = req('typescript'), out = fs.mkdtempSync('/tmp/ims-migrate-');
fs.symlinkSync(be + '/node_modules', out + '/node_modules');
const migrations = files.flatMap(f => {
	const js = path.join(out, path.basename(f, '.ts') + '.js');
	fs.writeFileSync(js, ts.transpileModule(fs.readFileSync(path.join(listing, f), 'utf8'), {compilerOptions: {module: 'commonjs', target: 'es2022', experimentalDecorators: true}}).outputText);
	return Object.values(require(js)).filter(v => typeof v === 'function');
});
(async () => {
	const ds = await new (req('typeorm').DataSource)({type: 'mysql', host: '127.0.0.1', port: 3307, username: 'root', password: 'local', database, migrations, migrationsTransactionMode: 'each'}).initialize();
	try {
		const names = migrations.map(m => new m().name ?? m.name);
		if (way === 'down') {
			const [last] = await ds.query('select name from migrations order by id desc limit 1').catch(() => []);
			if (!names.includes(last?.name)) throw new Error("the last migration in this database isn't from this branch, nothing undone");
			await ds.undoLastMigration(); console.log(`undone on ${database}: ${last.name}`);
		} else {
			const done = await ds.runMigrations(); console.log(done.length ? `run on ${database}: ${done.map(m => m.name).join(', ')}` : 'nothing new to run');
		}
	} finally { await ds.destroy(); }
})().catch(e => { console.error(e.message); process.exit(1); });
E

# ims-run NAME: builds and starts the copy NAME on its own ports, MySQL and Mongo databases and Redis. NAME main: the main clones.
cat > /usr/local/bin/ims-run <<'E'
#!/bin/bash
set -eu
export PATH=/opt/node24/bin:$PATH
. /opt/ims/copy.sh; copy "${1:?name}"
sql() { docker compose -p ims -f /opt/ims/compose.yml exec -T -e MYSQL_PWD=local mysql mysql -h127.0.0.1 -uroot -N "$@"; }
export NODE_ENV=development RUNTIME=local LISTING_REGION="${LISTING_REGION:-EG}" AWS_DEFAULT_REGION=eu-central-1 DD_ENABLE=false DD_TRACE_ENABLED=false
export DB_PORT=3307 DB_USERNAME=root DB_PASSWORD=local DB_HOST_MASTER=127.0.0.1 DB_HOST_READ=127.0.0.1 DB_NAME="$db"
export DOCUMENT_DB_URI="mongodb://127.0.0.1:27017/$db" REDIS_URL="redis://127.0.0.1:$rp" UMS_REDIS_URL="redis://127.0.0.1:$rp" SERVER_PORT="$bp" SERVER_DOMAIN="http://localhost:$bp"
# Every other required setting gets a dummy value, so nothing can reach a real Nawy service.
for v in $(perl -0ne 'while(/\n\s*\@Variable\(([^)]*)\)\s*public static (?:readonly )?(\w+)/g){my($o,$n)=($1,$2);print "$n\n" if $o eq "" || $o=~/requiredFor/}' "$be/src/Environments.ts"); do
  [ -n "${!v:-}" ] || case "$v" in *URL|*URI) export "$v=http://127.0.0.1:9/none";; *) export "$v=none";; esac
done
export AWS_COGNITO_ADMINS_POOL_ID=eu-central-1_none
(cd "$be" && NODE_OPTIONS=--max-old-space-size=6144 node_modules/.bin/nest build)
if [ "$(sql -e "select count(*) from information_schema.tables where table_schema='$db'")" = 0 ]; then
  for schema in "$root/.worktrees/$name-listing/scripts/cloud/schema.sql" "$root/apps/listing-backend/scripts/cloud/schema.sql" ""; do [ -s "$schema" ] && break; done
  if [ -s "$schema" ]; then ims-db new "$db" "$schema"; else
    sql -e "create database if not exists $db character set utf8mb4"; node /opt/ims/tables-from-code.js "$be" "$db"
  fi
fi
halt
redis-cli -p "$rp" ping >/dev/null 2>&1 || redis-server --port "$rp" --bind 127.0.0.1 --save '' --daemonize yes >/dev/null
(cd "$be" && node dist/config/seed.cli.js > "/tmp/ims-$name-seed.log" 2>&1)
(cd "$be" && exec nohup node dist/main.js) > "/tmp/ims-$name-backend.log" 2>&1 < /dev/null &
export VITE_APP_PUBLIC_API="http://localhost:$bp" VITE_APP_LISTING_URL="http://localhost:$bp" VITE_APP_EREALTY_URL="http://localhost:$bp" VITE_APP_REGION="$LISTING_REGION"
export VITE_APP_PYTHON_SEREVR_BASE_URL=http://127.0.0.1:9 VITE_APP_AWS_APP_CLIENT_ID=standin VITE_APP_AWS_POOL_ID=eu-central-1_standin VITE_APP_COGNITO_DOMAIN=localhost
export VITE_APP_COGNITO_REDIRECT_URI="http://localhost:$fp/" VITE_APP_COGNITO_SIGNOUT_REDIRECT_URI="http://localhost:$fp/"
(cd "$fe" && exec nohup node_modules/.bin/vite --no-open --port "$fp" --strictPort) > "/tmp/ims-$name-frontend.log" 2>&1 < /dev/null &
for u in "$bp/health" "$fp/"; do
  for _ in $(seq 90); do curl -sf -o /dev/null -m 2 "http://localhost:$u" && { echo "http://localhost:$u is up"; continue 2; }; sleep 1; done
  echo "http://localhost:$u did not start, see /tmp/ims-$name-*.log" >&2; exit 1
done
E
chmod +x /usr/local/bin/ims-{packages,open,install,run}

# ims-shot NAME PAGE FILE.png: opens a page of the running copy NAME in Chrome, signed in as the made-up test admin, and saves a picture.
cat > /opt/ims/shot.mjs <<'E'
import {spawn} from 'node:child_process';
import {mkdtempSync, writeFileSync} from 'node:fs';
const [, , ui, page = '/', file = '/tmp/ims.png'] = process.argv;
const app = `http://localhost:${ui}`, port = Number(ui) + 1000, sleep = ms => new Promise(r => setTimeout(r, ms));
const part = o => Buffer.from(JSON.stringify(o)).toString('base64url'), now = Math.floor(Date.now() / 1000);
const token = claims => [part({alg: 'RS256', kid: 'standin'}), part({sub: 'test-admin', iat: now, exp: now + 86400, ...claims}), 'c3RhbmRpbg'].join('.');
const client = 'standin', user = 'test-admin', root = `CognitoIdentityServiceProvider.${client}`;
const cookies = {
	[`${root}.LastAuthUser`]: user,
	[`${root}.${user}.accessToken`]: token({token_use: 'access', client_id: client, username: user}),
	[`${root}.${user}.idToken`]: token({token_use: 'id', aud: client, name: 'Test Admin', email: 'test.admin@example.com', 'cognito:groups': ['admin']}),
	[`${root}.${user}.refreshToken`]: 'none',
	[`${root}.${user}.clockDrift`]: '0',
};
const chrome = spawn(process.env.CHROME_PATH || '/usr/bin/google-chrome', ['--headless=new', '--no-sandbox', '--window-size=1440,900', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync('/tmp/ims-chrome-')}`, 'about:blank'], {stdio: 'ignore'});
try {
	let target;
	for (let i = 0; i < 40 && !target; i++) {
		await sleep(500);
		target = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {method: 'PUT'}).then(r => r.json()).catch(() => undefined);
	}
	if (!target) throw new Error('Chrome did not start');
	const socket = new WebSocket(target.webSocketDebuggerUrl), waiting = new Map(), problems = [];
	await new Promise((ok, no) => { socket.onopen = ok; socket.onerror = no; });
	let id = 0;
	const call = (method, params = {}) => new Promise((ok, no) => { waiting.set(++id, {ok, no}); socket.send(JSON.stringify({id, method, params})); });
	socket.onmessage = ({data}) => {
		const m = JSON.parse(data);
		if (m.id) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); }
		if (m.method === 'Runtime.exceptionThrown') problems.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
		if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) problems.push(`${m.params.response.status} ${m.params.response.url}`);
	};
	for (const domain of ['Network', 'Page', 'Runtime']) await call(`${domain}.enable`);
	for (const [name, value] of Object.entries(cookies)) await call('Network.setCookie', {name, value, url: app, path: '/'});
	await call('Page.navigate', {url: app + page});
	await sleep(Number(process.env.WAIT_MS ?? 15000));
	const where = await call('Runtime.evaluate', {expression: 'location.pathname', returnByValue: true});
	const {data} = await call('Page.captureScreenshot', {format: 'png'});
	writeFileSync(file, Buffer.from(data, 'base64'));
	console.log(`saved ${file}, the page shown is ${where.result.value}`);
	if (problems.length) console.log('problems on the page:\n' + [...new Set(problems)].slice(0, 10).join('\n'));
	socket.close();
} finally { chrome.kill(); }
E
printf '#!/bin/bash\nset -eu\n. /opt/ims/copy.sh; copy "${1:?name}"; shift\nexec /opt/node24/bin/node /opt/ims/shot.mjs "$fp" "$@"\n' > /usr/local/bin/ims-shot
chmod +x /usr/local/bin/ims-shot

mkdir -p /opt/ims/folder ~/.claude/skills/{ims-start,ims-end,ims-local-env}
cat > ~/.claude/CLAUDE.md <<'SKILL'
# IMS work in this cloud session

Work in the IMS folder, never in one repository alone. If there is no `IMS` folder beside the repositories, run `ims-open` in the folder that holds them. Then read `IMS/AGENTS.md` before anything else and run every command from `IMS`. It holds all four repositories: `apps/ims-frontend`, `apps/ims-backend`, `apps/listing-backend` and `apps/ims-ai`. A repository that `ims-open` calls missing has to be added to the session first, then run `ims-open` again.
SKILL
cat > /opt/ims/folder/AGENTS.md <<'SKILL'
# IMS — Nawy Inventory (cloud copy)

This is Ezz's IMS folder in a Claude cloud session, laid out as on his Mac. Always write to him in English, even when he speaks Arabic. Data here is made up. Never bring in staging or production rows, a Nawy key or a password. The login package is a stand-in where everyone is an admin, so permissions are never tested here: say so when a change touches them.

| Folder | What |
|---|---|
| `apps/ims-backend/` | repo `NawyRE/nawy-inventory-backend` — NestJS, TypeORM on MySQL 8, Mongoose (DocumentDB), Redis, BullMQ |
| `apps/ims-frontend/` | repo `NawyRE/nawy-inventory-frontend` — React 18, Vite, TS strict, MUI, TanStack Query/Table |
| `apps/listing-backend/` | repo `NawyRE/nawy-listing-backend` — the nawy.com backend that owns the shared MySQL; IMS touches it only for schema migrations (2); not installed, never run |
| `.worktrees/` | one private copy of all four repos per piece of work: `<folder>-frontend`, `<folder>-backend`, `<folder>-listing`, `<folder>-ims-ai` (see 3) |
| not here | the prototype (`ezzhassan97/ims-v0`) and `../product-workspace/` stay on the Mac |
| `apps/ims-ai/` | repo `NawyRE/brochure-extractor` — the AI team's Python service (FastAPI, Qdrant, Mongo, MySQL; brochure/launch extraction, WhatsApp media, summaries, SEO prompts in `prompts/`); cloned 2026-10-19 to study it before moving features into IMS or adjusting it there without breaking changes; never run so far |
| `.claude/skills/` | `ims-start`, `ims-end`, `ims-local-env`. The Mac's `ims-code-reference`, `ims-jira-ticket`, `ims-sql` and UAT skills aren't here yet: use each repo's own `CLAUDE.md`, `AGENTS.md` and skills, `/nawy-dev-flow:conventions` and `/nawy-product-flow:story`, and say which one was missing |

## 1. Working with Ezz

- Ezz Hassan is the Senior PM who owns IMS: tech-savvy, not a developer, working in these repos on the tech team's
  trust. Explain plainly, no jargon; before touching infrastructure (S3, Mongo, env), say where it writes and why it's
  the repo's own pattern, so PRs read as conventional.
- Follow what exists: the repo's patterns, architecture and modular structure; reuse existing components and
  helpers; feature-scoped, descriptive file and symbol names; best practices always. A UI uplift keeps the existing
  components and look and changes only what Ezz listed; ask before inventing layouts or interactions.
- Never break what already works: keep changes local to the feature; touch shared code or existing modules only
  when the task needs it, and say so.
- **MySQL schema changes** (new or altered columns, tables, indexes, migrations): never without Ezz's explicit
  confirmation, every time — then Claude writes it as a migration in `nawy-listing-backend`, runs it on the local MySQL
  (`ims-local-env` skill) and ships it as a third PR (2), with the exact DDL also in the backend PR description. New Mongo collections are fine.
- **Never merge** without Ezz's explicit permission — the one exception is merging a feature branch into `testing`
  in `/ims-end` (2). Never into `staging`, `main` or `prod`; never self-merge, reset, force-push or resolve conflicts
  without his go-ahead.

## 2. Branches, PRs, deployment

- GitHub: the session is already signed in for the repos it holds. No `GH_TOKEN` and no `gh auth`. Where `gh pr` or `gh run` is refused, use the session's GitHub tools or `gh api`.
- Every branch starts from the latest `main`; frontend and backend use the **same branch name**:
  `IMS-<ticket>-<Title-Words-Hyphenated>` (plain kebab-case only for work with no ticket). Commits start `IMS-<n>: `.
- Build the feature end to end locally first (frontend + backend + the local MySQL, `ims-local-env` skill).
- **Release flow (Ezz, 2026-12-21): `testing` first, then `staging`.**
  1. Done locally → `/ims-end <folder>` pushes the branch and **merges it straight into `testing`** (no PR; a merge
     commit on `testing` only, the feature branch stays clean), in the order `listing-backend`, `ims-backend`,
     `ims-frontend`, the backend only after the listing deploy finished on testing. A conflict with `testing` → stop
     and ask Ezz, never resolve it. The story moves Code Review/In Progress → **Ready For Testing**.
  2. The tester tests on the testing environment and comments; fixes go on the same branch, and `/ims-end` merges it
     into `testing` again (story → Ready for Re-test).
  3. Tester passes it (story → **Ready For Staging**) → `/ims-end <folder> staging` opens one PR per repo into
     **`staging`** from the latest branch, title `IMS-<n> <Title>`, reviewers **Mazen (`mazenfayez`) and Nour Salem
     (`nsalem95`)** on every repo — remove the CODEOWNERS auto-adds (anyone else). Never into `main` or `prod`.
- **Schema change → also `NawyRE/nawy-listing-backend`** (owns the shared MySQL), same branch name and Jira key: merged
  into its `testing` first, and later a PR into its `staging` (reviewers Mazen and Nour). Claude does all of it, never
  Ezz: `scripts/ims-worktree.sh listing <folder>` makes `.worktrees/<folder>-listing` on the branch, the migration goes
  in `src/database/migrations/` (format and listing-side entity edits: `ims-code-reference` skill,
  `references/schema-and-data.md`), `scripts/ims-worktree.sh migrate <folder>` runs it on the local MySQL
  (`migrate <folder> down` undoes it), the feature is built and tested on top. The listing backend runs a migration
  itself when it deploys, so merging the listing branch into `testing` changes testing's database: it needs Ezz's own
  yes each time, naming the DDL. Staging PRs merge in the same order; the backend PR says so under `## Depends on`,
  with the DDL under Notes for the reviewer.
- PR description: one-line summary, **Linked PR** to the other repos' PRs (all ways), `## Changes` as concise numbered
  and nested numbered lists, `## Notes for the reviewer` (merge order, conflicts, DDL, what was not tested).
- Adjustments after a staging merge: same branch → commit → push → merge into `testing` again → a **new** PR into `staging`.
- **Never merge `staging` or `testing` into a feature branch** (neither is a superset of `main`, so the branch would carry
  staging-only work to production). **Conflicts with staging are not ours to fix:** list them under Notes for the
  reviewer and tell Ezz; whoever merges resolves them by merging the branch into staging (or a throwaway branch cut
  from staging), never with GitHub's "Resolve conflicts" button.
- A push to `testing` deploys testing, a push to `staging` deploys staging; leads release `main` → `prod` (EG + UAE, + Iraq for the frontend).
  Branch ↔ env: `dev`, `testing`, `uae-testing`, `staging`, `prod`. Run lint/build yourself before pushing — no hooks.

## 3. Commands

- `/ims-start <folder> <branch>`, `/ims-end <folder> [staging]`: as on the Mac, in `.claude/skills/`.
- `scripts/ims-worktree.sh start|run|stop|end|list|listing|migrate <folder>`: the same script name and arguments as on the Mac; `run` and `stop` are new here.
- Jira: project IMS (id 10041) only. The key in branch, commits and PR titles links them.
- Parallel work: never switch the branch of anything in `apps/`. Each copy has its own ports, MySQL and Mongo databases and Redis, so copies share nothing but the MySQL and Mongo servers.
- Memory: a session has 16 GB and a running copy takes 2 to 3 GB. Run at most 4 copies at once. Copies that aren't running cost only disk.
- MySQL only. Never set up Postgres for IMS here.

## Learned rules
- When adding charts, reuse the IMS charts library if one exists; otherwise use a modern, sleek chart library such as Tremor or shadcn charts, and don't implement every chart in a screenshot if it isn't needed.
- Send all Slack notifications fired from the IMS backend through the designated Slack app, using the token stored in the .env file.
- When testing, do not queue all projects; limit test runs so they don't cause a large bill.
- IMS design work goes into the one IMS Design artifact, built from its Design system page. Detail: the frontend's `ims-design-system` skill.
SKILL
cat > /opt/ims/folder/ims-worktree.sh <<'SKILL'
#!/bin/bash
# The cloud version of scripts/ims-worktree.sh, run from the IMS folder. One private copy of all four repositories per piece
# of work, with its own ports, databases and Redis. Worktrees are made and removed by the plugin's own scripts/dev-flow.mjs.
#   start <folder> <branch>   make or reuse the copy     run <folder>    build and start both apps
#   stop <folder>             stop its apps              end <folder>    remove it and its databases (refuses with unsaved or unpushed work)
#   list                      every copy and its state   listing <folder>  where its migrations go
#   migrate <folder> [down]   run, or undo, the branch's own migrations on this copy's database only
set -eu
. /opt/ims/copy.sh; cd "$root"
flow() { node scripts/dev-flow.mjs "$@"; }
case "${1:-}" in
  start) flow start "${2:?folder}" "${3:?branch}"; copy "$2"; echo "next: scripts/ims-worktree.sh run $2 (backend $bp, frontend $fp, database $db)" ;;
  run) ims-run "${2:?folder}" ;;
  stop) copy "${2:?folder}"; halt; echo "$2 stopped" ;;
  end) copy "${2:?folder}"; [ -f "$ports" ] || { echo "$2 is not a copy" >&2; exit 1; }
    flow end "$2"; halt; ims-db drop "$db"; rm -f /tmp/ims-"$name"-{backend,frontend,seed}.log ;;
  list) flow list ;;
  listing) copy "${2:?folder}"; echo "$root/.worktrees/$2-listing/src/database/migrations" ;;
  migrate) copy "${2:?folder}"; node /opt/ims/migrate.js "$be" "$root/.worktrees/$2-listing" "$db" "${3:-up}" ;;
  db|db-refresh|db-reset|tunnels) echo "not in the cloud: every copy has its own local MySQL and Mongo, and nothing reaches staging" >&2; exit 1 ;;
  *) sed -n '2,8p' "$0" >&2; exit 1 ;;
esac
SKILL
cat > ~/.claude/skills/ims-start/SKILL.md <<'SKILL'
---
name: ims-start
description: Starts or resumes a piece of IMS work, run as /ims-start with a worktree folder and a branch. The first time for a branch it files the Jira story (To Do, Ezz, Mazen reviewing, right epic and release, due in a week) and names the branch after it; then gives the work its own worktree copies of all four IMS repos, with their own ports and databases, from the latest main. Use when Ezz starts, resumes or switches to IMS work, or asks for a session, worktree or branch for it.
argument-hint: [folder] [branch]
---

# /ims-start <folder> <branch>

`<folder>` is a short kebab-case label for the copies (`ingestion` → `.worktrees/ingestion-frontend`, `-backend`).
`<branch>` is either a full branch `IMS-1523-New-Ingestion-Flow`, or just the title words `New-Ingestion-Flow` for
new work. Missing either → ask once, suggesting a folder from the branch words.

## 1. The ticket and the branch name

1. Branch starts with `IMS-<n>-` → the ticket is IMS-<n>: read it with `Atlassian:getJiraIssue`. Fill whatever is
   missing (epic, Code Reviewer, due date, fix version, a
   description); still **Open** → move it to To Do.
2. Title words only → first look for work already started under that title:
   `git -C apps/ims-frontend branch -a --list '*<Title-Words>'` (and the other three). Found `IMS-<n>-<Title-Words>` → use it.
3. Nothing found → **create the story** with `/nawy-product-flow:story` (show it first; title from the words, epic
   found or created, release, To Do, assigned to Ezz, Mazen as Code Reviewer, due in a week, draft Objective from
   what Ezz said in this session). The branch is `IMS-<n>-<Title-Words>`.
4. Ezz says there is no ticket for this ("no Jira", an experiment) → keep his plain kebab-case branch name.

## 2. The copies

Run from the IMS folder (`ims-open` makes it when it isn't there): `scripts/ims-worktree.sh start <folder> <branch>`. It:
1. first ends finished copies (every PR merged, nothing unsaved, unpushed or running) and prints why each other copy stays;
2. makes or reuses `.worktrees/<folder>-{frontend,backend,listing,ims-ai}`, all four on the branch: the local branch, else the
   one on GitHub, else a **new branch from the latest origin/main**, never touching the clones in `apps/`;
3. gives the two apps their packages (linked from `apps/` in seconds, or installed when the branch changed them) and the first
   free port pair (9001/3001, 9002/3002, …).

First time in a session: `ims-install` and `ims-db up` before it. If it stops, tell Ezz plainly and suggest the fix.

## 3. Start both apps, and prove the data flows — always, before reporting

1. `scripts/ims-worktree.sh run <folder>`: builds and starts both apps on the copy's own MySQL database, Mongo database
   (`ims_<folder>`) and Redis, and waits until both answer. After a backend change, run it again; the frontend reloads by itself.
2. Add the made-up rows the work needs, with plainly invented names.
3. **Data**: a list call on `localhost:<backend port>` returns those rows.
4. **Screen**: `ims-shot <folder> /areas /tmp/areas.png`, then look at it. The sign-in page means the made-up login failed: say so.

A check that still fails after one fix → report what works and what doesn't, never "ready".

## 4. Report, then work there

Tell Ezz in a few lines: the ticket link and epic (new or existing), the branch (new from main / resumed), the folders and
ports, that the data is made up, and the checks: database ✓, backend ✓, frontend ✓, data ✓, screen ✓. Then:
- work only in `.worktrees/<folder>-*`. A feature may change any of the four repos together;
- a new or changed table, column or index → say exactly what and get Ezz's yes (he never writes or runs SQL), then write the
  migration in `.worktrees/<folder>-listing/src/database/migrations/` in the format of the newest ones,
  `scripts/ims-worktree.sh migrate <folder>` (runs it on this copy's database only; `migrate <folder> down` undoes it), edit
  the IMS entity, run the copy again and build on top. Never DDL by hand. Built from code, the tables only roughly match
  Nawy's: with no `schema.sql`, never call a migration tested;
- commit messages start with the key: `IMS-<n>: <what changed>`. Push the branch once Ezz has said it may be pushed: a cloud
  session that goes idle can lose what isn't on GitHub;
- follow the IMS `AGENTS.md`, and the `ims-local-env` skill when the setup breaks.

When the work is done, `/ims-end <folder>`.
SKILL
cat > ~/.claude/skills/ims-end/SKILL.md <<'SKILL'
---
name: ims-end
description: Finishes a piece of IMS work in two rounds, run as /ims-end with the worktree folder. Default round (testing) - checks the code, completes the Jira story, pushes the branches and merges them straight into the testing branch (no PR; listing-backend first when there is a migration, with Ezz's own yes for it), moves the story to Ready For Testing and keeps the copies for the tester's fixes. Staging round (/ims-end <folder> staging, after the tester passes the story) - opens one PR per repo into staging from the latest branch (Mazen and Nour Salem reviewing, each linking the others), asks about a release doc for a big feature, messages Mazen on Slack, then removes the worktree copies. Use when Ezz says the work is done, ship it, merge it to testing, push, or open the staging PRs.
argument-hint: [folder] [staging]
---

# /ims-end <folder> [staging]

Cloud notes: the session is already signed in to GitHub for its repos, so there is no `GH_TOKEN`. Where `gh pr` or `gh run` is refused, use the
session's GitHub tools or `gh api`. `.worktrees/<folder>-ims-ai` with commits (brochure-extractor): ask Ezz which branch and reviewer first.

The release flow is `testing` first, then `staging` (Ezz, 2026-12-21):

| Round | Run as | Does | Story ends in |
|---|---|---|---|
| Testing (default) | `/ims-end <folder>` | steps 1–4: checks, story, push, **merge into `testing`** (no PR) | Ready For Testing (Ready for Re-test after fixes) |
| Staging | `/ims-end <folder> staging` | steps 1–2, 5–7: PRs into `staging`, Slack to Mazen, copies removed | Code Review |

Run the staging round only when the story is in **Ready For Staging** (the tester passed it); otherwise say so and stop.
Invoking it is Ezz's go-ahead to push, merge into `testing` (testing round) or open the staging PRs and message Mazen
(staging round). It is never a go-ahead to merge into `staging`, `main` or `prod`.

## 1. What is being shipped

`.worktrees/<folder>-frontend` and `-backend`: their branch, the ticket key `IMS-<n>` from it, and per repo the
commits and changes against `origin/main`. A repo with nothing on the branch gets no push and no PR.
`.worktrees/<folder>-listing` has commits → the work has a schema change (Ezz confirmed it; its migration ran on the local
MySQL with `scripts/ims-worktree.sh migrate <folder>`) → the listing branch goes first, in both rounds.

## 2. Ready to push

1. Unsaved changes → commit them: `IMS-<n>: <what changed>`.
2. Checks, and fix what fails before going on:
   - frontend: `node .yarn/releases/yarn-*.cjs lint` and `node .yarn/releases/yarn-*.cjs build`;
   - backend: `npx tsc --noEmit`, `node .yarn/releases/yarn-*.cjs test`, then prettier and eslint `--fix` on the
     branch's files only — `git diff --name-only origin/main...HEAD | xargs node_modules/.bin/prettier --write`, same
     for `node_modules/.bin/eslint --fix` (`yarn format` / `lint:fix` rewrite ~150 unrelated files);
     formatting changes → commit `IMS-<n>: lint and format`;
   - the tech lead's rules: `ims-code-reference` isn't in the cloud yet, so run `/nawy-dev-flow:review` and say so. The backend
     suite needs `NODE_OPTIONS="--experimental-vm-modules --max-old-space-size=3072"` and `--maxWorkers=4`; 80 tests in the 4
     admin agent gateway specs fail here on main too, because of the login stand-in.
3. **Stop and ask Ezz** before going on if any of these holds:
   - a MySQL schema change (an `*.entity.ts` column/table/index, a migration) he has not confirmed in this work;
   - anything that changes existing shared code in a way he has not seen.
4. Conflicts with staging: `git merge-tree --write-tree --name-only origin/staging HEAD` (after `git fetch`).
   Conflicts are **not** resolved here — list the files under Notes for the reviewer and tell Ezz.

## 3. The Jira story

Complete the ticket from what was actually built (the diffs and this
session): Objective, Requirements, References, Testing — the format of `/nawy-product-flow:story`. Set Testing Environment =
Staging, and fill Code Reviewer (Mazen), due date or fix version if any is missing. No PR links in the
description — the key links them.

## 4. Testing round: merge into `testing`

Per repo with commits, in the order `listing-backend`, `ims-backend`, `ims-frontend`:
1. `git push -u origin <branch>`, then `git fetch origin testing`.
2. Conflicts: `git merge-tree --write-tree --name-only origin/testing HEAD`. Any conflict → stop, list the files and
   ask Ezz; never resolve it, never merge `testing` into the branch.
3. Merge without checking `testing` out (other sessions use the main clones):
   `tree=$(git merge-tree --write-tree origin/testing HEAD)`, then
   `sha=$(git commit-tree $tree -p origin/testing -p HEAD -m "Merge branch '<branch>' into testing")` and
   `git push origin "${sha}:refs/heads/testing"`. A rejected push means `testing` moved: fetch and repeat; never force.
4. **Listing branch (a migration):** merging it makes the listing backend run the migration on testing's database when
   it deploys. Ask Ezz first, as one standalone yes/no naming the DDL and "testing's MySQL", every time. After the
   merge, wait for its testing deploy (`gh run list --repo NawyRE/nawy-listing-backend --branch testing`) before
   merging the backend, or the backend's pages that read the new column fail on testing.
5. Move the story (`listJiraIssueTransitions`, then `transitionJiraIssue`): first round → **Ready For Testing**
   (from Code Review it is "Pending Testing", id `9`; from To Do step through "Development Started" `6` and
   "Pending Review" `7` first); after fixes for the tester's comments (story in Returned for Fix) → **Ready for
   Re-test**. Tell Ezz the status it landed in.
6. No Slack message and no copies removed: the copies stay for the tester's fixes (step 7 runs in the staging round).
   Report: what was merged into `testing` per repo (commit range), the story's status, and that the staging round
   follows once the tester moves the story to Ready For Staging.

## 5. Staging round: open the PRs

Per repo with commits:
`git push -u origin <branch>`.

An open PR for the branch already exists → the push updated it; refresh its description. Otherwise open one:
`gh pr create --base staging --head <branch> --title "IMS-<n> <Ticket title>" --reviewer mazenfayez,nsalem95 --body …`
— the listing-backend migration first when there is one (5b), then the backend, then the frontend with the
others' links, then edit the earlier descriptions so every PR links every other. A PR from this branch was merged
before → a new PR (adjustments go in a new PR into staging). With a migration, the backend description gets
`## Depends on` above `## Changes`: `- NawyRE/nawy-listing-backend#<n> — adds <columns/tables>; it must deploy first,
or <what fails>.`, and the DDL under Notes for the reviewer.

Description, in the shape of the team's PRs (see NawyRE/nawy-inventory-frontend#919):
```
<One or two sentences: what this PR adds.>

**Linked PR:** NawyRE/nawy-inventory-<other>#<n> — <merge order if it matters, e.g. merge the backend first>

## Changes
### 1. <Area>
1. <Concise point>
   1. <Detail>

## Notes for the reviewer
1. <Merge order, conflicts with staging and how to resolve them, DDL to apply (only when Ezz confirmed it),
   shared code touched, what was not tested end to end>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```

Then reviewers: `gh pr view <n> --json reviewRequests` — remove everyone but Mazen and Nour (`mazenfayez`,
`nsalem95`) that GitHub added (CODEOWNERS auto-adds others): `gh pr edit <n> --remove-reviewer <login>`.

### 5b. Schema change → the migration PR on `NawyRE/nawy-listing-backend`

That repo owns the shared MySQL and runs pending migrations itself when it deploys, so this PR merges **first**.
The copy is `.worktrees/<folder>-listing`, on the same branch; its format rules are in the `ims-code-reference`
skill, `references/schema-and-data.md`.
1. Check it: the branch adds only migration file(s) under `src/database/migrations/` (+ a listing entity column when
   that table has an entity there); each has a matching `down`; `scripts/ims-worktree.sh migrate <folder> down` then
   `migrate <folder>` both pass on the local MySQL (proves the undo works and leaves it applied). The listing app is
   not installed, so no lint/build there — keep the file to the format of its newest migrations.
2. Unsaved → commit `IMS-<n>: <what the migration adds>`; `git -C .worktrees/<folder>-listing push -u origin <branch>`.
3. `gh pr create --repo NawyRE/nawy-listing-backend --base staging --head <branch> --title "IMS-<n> <Ticket title>"
   --reviewer mazenfayez,nsalem95 --body …` in the shape of step 4: one sentence (what it adds, for which IMS
   feature), **Linked PR** to the backend and frontend PRs (merge this first), `## Changes` (tables, columns,
   indexes), `## Notes for the reviewer` (it runs on deploy, before NawyRE/nawy-inventory-backend#<n> deploys; the exact
   SQL of `up` and `down`; already run on testing). Then remove the CODEOWNERS auto-adds so only Mazen and Nour review.
4. The listing copy is removed with the others by `scripts/ims-worktree.sh end <folder>` (step 7).

Once the staging PRs are open, **move the story to Code Review** (Ezz's rule, every time): find the transition with
`listJiraIssueTransitions` (via `Atlassian:discover` → `Atlassian:executeRead`) and apply it with `Atlassian:transitionJiraIssue`; the result
reports the status it landed in. From Ready For Staging, pick the transition that lands on
Code Review; if none does directly, step through whatever leads there and tell Ezz which you used.

Never merge a PR, never approve, never push to `staging`, `main` or `prod`. The only merge is the testing round's (4).

### 5c. Big feature → a release doc

Never write one unasked. The product site isn't in the cloud, so on Ezz's yes write it as a file and hand it over.

## 6. Tell Mazen on Slack (staging round)

Once the PRs are open (not for a push that only updated an open PR), send Mazen Fayez a direct message with the
Slack connector: `Slack:slack_send_message` with `channel_id` **`U07KPM35JSJ`** (Mazen.fayez@nawy.com; if that ever
fails, find him again with `slack_search_users` "Mazen"), exactly this shape:
```
*Pull request review:*
*IMS-<n> <Story title, exactly as in Jira>*
<One or two plain sentences: what this work adds or fixes; the merge order when it matters.>

Frontend PR: <frontend PR link>
Backend PR: <backend PR link>
Listing backend PR (migration): <link>
Release doc: <link>
Story: https://nawy.atlassian.net/browse/IMS-<n>
```
Bold is Slack's single asterisks `*…*` — `**…**` arrives as literal asterisks. Slack has no underline. Keep the
blank line between the summary and the links. Only the PRs that were opened, and a release doc when there is one, get a line; the Story line always
stays, last. Slack connector off or not connected → turn it on
(`set_session_connector_enabled` "Slack"); not connected at all → give Ezz the message to paste and say so.

## 7. Check, clean up, report (staging round)

1. `Atlassian:getJiraIssue` `IMS-<n>` with `customfield_10000`: the Development panel should list the branch and the PRs
   (it can lag a minute; say so if it is still empty).
2. `scripts/ims-worktree.sh end <folder>` — stops this copy's servers and removes the copies; it refuses while
   anything is unsaved or unpushed. The branch stays, so `/ims-start <folder> IMS-<n>-<Title>` resumes it later.
   A refusal is never worked around (no removing by hand): the copies stay, and the next `/ims-start` prunes them
   once their PRs are merged and nothing is unsaved or only in this session.
3. Tell Ezz: the PR links (two, or three with the migration), the release doc link (and whether it is deployed), the ticket link, that Mazen was messaged, and anything
   waiting on him (conflicts, the migration to deploy first, untested parts). Last line: the copies removed with their
   ports now free, or the copies **kept** with `end`'s reason (unsaved files, N commits only in this session, still running)
   and their ports still reserved.
SKILL
cat > ~/.claude/skills/ims-local-env/SKILL.md <<'SKILL'
---
name: ims-local-env
description: How the IMS setup works in a Claude cloud session and how to fix it when it breaks. Use when data is missing, a database or an app doesn't start, packages fail to install, or a screen shows the sign-in page.
---

# IMS environment in the cloud

| On the Mac | Here |
|---|---|
| Local MySQL on 3307 with a copy of staging | MySQL 8.4 on 127.0.0.1:3307 (user root, password local), one database per copy, `ims_<folder>`, made-up rows |
| Testing Mongo through tunnel 27317 | Mongo 6 on 127.0.0.1:27017, one database per copy, same name |
| One Redis and cron locks | a Redis per copy (6380 for the first), so scheduled jobs reach only that copy |
| Tunnels, VPN, SSH key, 7-day password | none, and none can work here: a session sends only web traffic |
| Sign-in on 9000 | a made-up admin login that `ims-shot` uses |
| S3 and AI keys | none: those screens show errors, test them on testing or staging |

- Databases down (after a pause the session loses its servers): `ims-db up`, then `scripts/ims-worktree.sh run <folder>` for each copy in use.
- Logs: `/tmp/ims-<folder>-backend.log`, `-frontend.log`, `-seed.log`; packages: `/tmp/ims-install-*.log`.
- Tables come from `scripts/cloud/schema.sql` in listing-backend when it is there, else from the backend's own code.
- Start over: `scripts/ims-worktree.sh stop <folder>`, `ims-db drop ims_<folder>`, then `run` again.
- Real DocumentDB refuses update pipelines, and this Mongo accepts them: write classic `$set` / `$unset`.
- Use Node 24: put /opt/node24/bin first on PATH.
SKILL

# Ezz's own plugins, from his public GitHub repository. Without them the session still works, with fewer commands.
if command -v claude >/dev/null; then
  timeout 120 claude plugin marketplace add ezzhassan97/nawy-plugins </dev/null || true
  for p in nawy-dev-flow nawy-product-flow nawy-design-flow; do timeout 60 claude plugin install "$p@nawy" </dev/null || true; done
fi

# ims-config [FOLDER]: writes the settings the nawy-dev-flow plugin reads, from its own IMS profile, changed for the cloud.
cat > /opt/ims/config.js <<'E'
const fs = require('fs'), path = require('path'), os = require('os');
const root = path.resolve(process.argv[2] || '.'), home = path.join(os.homedir(), '.claude');
const plugin = path.join(home, 'plugins/marketplaces/nawy/plugins/nawy-dev-flow');
if (!fs.existsSync(plugin)) { console.error('The nawy-dev-flow plugin is not installed here. /ims-start and /ims-end work without it.'); process.exit(1); }
const p = JSON.parse(fs.readFileSync(path.join(plugin, 'profiles/ims.json')));
const statuses = {start: 'To Do', review: 'Code Review', uat: ['Product UAT', 'Ready for Re-test'], passed: 'Ready for Deployment', returned: 'Returned for Fix', released: 'Released', done: 'Done', ...p.jira.statuses};
const jira = {site: 'https://nawy.atlassian.net', cloudId: '0017b80f-36c4-4d72-b6b0-86e2ec8403f6'};
const flow = {product: p.product, you: 'Ezz Hassan', branches: p.branches, flow: p.flow, review: p.review, migrations: p.migrations, startGuards: [], tunnels: [],
	localDb: {name: 'this session', port: 3307, start: 'ims-db up'},
	jira: {...jira, ...p.jira, statuses, codeReviewerField: 'customfield_10095', developmentField: 'customfield_10000'},
	// All four repositories get a worktree in every copy. Only the two apps get packages.
	repos: p.repos.map(({start, install, preview, onDemand, clone, ...r}) => {
		const main = path.join(root, 'apps', clone);
		return {...r, clone: 'apps/' + clone, ...(r.port ? {install: `ims-packages . "${main}"`} : {})};
	}).filter(r => fs.existsSync(path.join(root, r.clone))),
	rules: ['This is a cloud session: no tunnels, VPN or AWS keys. Each piece of work gets its own worktree, ports and databases: scripts/ims-worktree.sh start, run, end.',
		'Install, databases and apps: ims-install, ims-db, ims-run, ims-shot. Never start-guards or tunnels. Made-up data only.',
		'Nothing is pushed, merged into testing, changed in Jira or sent to a person before Ezz says yes to that step.']};
fs.writeFileSync(path.join(root, 'dev-flow.json'), JSON.stringify(flow, null, 2) + '\n');
fs.mkdirSync(path.join(root, 'scripts'), {recursive: true});
fs.copyFileSync(path.join(plugin, 'scripts/dev-flow.mjs'), path.join(root, 'scripts/dev-flow.mjs'));
for (const r of flow.repos) { // the plugin copies each clone's .env with the copy's ports; an empty, git-ignored one is enough here
	const env = path.join(root, r.clone, '.env');
	if (fs.existsSync(path.dirname(env)) && !fs.existsSync(env)) fs.writeFileSync(env, '');
}
fs.mkdirSync(path.join(home, 'nawy'), {recursive: true});
fs.writeFileSync(path.join(home, 'nawy/config.json'), JSON.stringify({version: 2, you: {name: 'Ezz Hassan', role: 'Senior PM', prefs: {language: 'English', detail: 'short', level: 'plain'}}, products: ['ims'], github: {org: 'NawyRE'},
	jira: {...jira, projects: {ims: 'IMS', erealty: 'ER', listing: 'NLP'}, boards: {ims: 1197, erealty: 1365}, defaults: {dueDays: 7, release: 'ask', epic: 'ask'}},
	db: 'local', workspaces: {ims: root}, productWorkspace: path.join(root, 'product-workspace')}, null, 2) + '\n');
console.log(`settings written for ${root}`);
E
printf '#!/bin/bash\nexec node /opt/ims/config.js "$@"\n' > /usr/local/bin/ims-config
chmod +x /usr/local/bin/ims-config

# Download the database images once, so later sessions start fast.
docker info >/dev/null 2>&1 || { nohup dockerd >/var/log/dockerd.log 2>&1 & }
for _ in $(seq 30); do docker info >/dev/null 2>&1 && break; sleep 1; done
docker compose -f /opt/ims/compose.yml pull --quiet || true
exit 0
