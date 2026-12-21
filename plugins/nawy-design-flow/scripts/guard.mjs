#!/usr/bin/env node
// Safety net for every Bash (or, on Windows, PowerShell) command Claude runs while a nawy plugin is on (PreToolUse hook, hooks/hooks.json).
// Blocks what the skills already forbid, in case a session drifts: merging or approving a PR, pushing to a protected
// branch, merging a shared PR branch into a feature branch, deploying. Exit 2 = blocked, the reason goes to Claude.
// Identical copy in both plugins (scripts/validate.sh checks). Self-check: node scripts/guard.mjs --test
// ponytail: a token scan, not a shell parser; quoting tricks can slip past it. It is a net, the skills are the rules.

import {existsSync, readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {pathToFileURL} from 'node:url';

const PROTECTED = ['main', 'master', 'staging', 'test', 'testing', 'prod', 'production', 'dev', 'uae-main', 'uae-testing'];
const SHARED = new Set(['staging', 'test', 'testing', 'prod', 'production', 'uae-testing']); // never merged into a feature branch
// The workspace's dev-flow.json (written by setup) names its protected branches; without one, the safe default.
export function protectedFor(cwd) {
	for (let dir = cwd; dir; dir = dirname(dir) === dir ? '' : dirname(dir)) {
		const file = join(dir, 'dev-flow.json');
		if (!existsSync(file)) continue;
		try {
			const list = JSON.parse(readFileSync(file, 'utf8')).branches?.protected;
			return new Set(Array.isArray(list) ? list : PROTECTED);
		} catch {
			break;
		}
	}
	return new Set(PROTECTED);
}
const ref = (t) => t.replace(/^\+/, '').split(':').pop().replace(/^refs\/heads\//, '').replace(/^origin\//, '');

export function why(command, protectedBranches = new Set(PROTECTED)) {
	for (const part of command.split(/&&|\|\||[;|\n]/)) {
		const t = part.trim().split(/\s+/);
		const at = (...w) => w.every((x, i) => t[i] === x);
		while (t.length && /^\w+=/.test(t[0])) t.shift(); // GH_TOKEN=… gh …
		if (at('gh', 'pr', 'merge')) return 'Never merge a PR: the reviewer merges.';
		if (at('gh', 'pr', 'review') && t.some((x) => x === '--approve' || x === '-a')) return 'Never approve a PR.';
		if (t[0] === 'gh' && t[1] === 'api' && t.some((x) => /\/pulls\/\d+\/merge\b/.test(x))) return 'Never merge a PR: the reviewer merges.';
		if (t[0] === 'git') {
			const g = t.slice(1).filter((x, i, a) => !(a[i - 1] === '-C') && x !== '-C');
			const args = g.slice(1).filter((x) => !x.startsWith('-'));
			if (g[0] === 'push') {
				const refs = args.slice(1); // after the remote
				const bad = refs.map(ref).find((r) => protectedBranches.has(r));
				if (bad) return `Never push to ${bad}: push your own branch and open a PR.`;
			}
			if (g[0] === 'merge' || g[0] === 'pull' || g[0] === 'rebase') {
				const bad = args.map(ref).find((r) => SHARED.has(r));
				if (bad) return `Never merge ${bad} into a feature branch: list the conflicts for the reviewer instead.`;
			}
		}
		if (t[0] === 'vercel' && t.some((x) => x === 'deploy' || x === '--prod')) return 'Never deploy: the owner deploys.';
	}
	return null;
}

if (process.argv[2] === '--test') {
	const blocked = ['gh pr merge 12', 'GH_TOKEN=$(x) gh pr merge 3 --squash', 'gh pr review 4 --approve', 'git push origin main',
		'git push -u origin HEAD:staging', 'git -C ims-backend push origin test', 'cd x && git push origin +testing',
		'git merge origin/staging', 'git pull origin testing', 'vercel deploy --prod', 'gh api repos/a/b/pulls/9/merge -X PUT'];
	const allowed = ['git push -u origin IMS-1234-main-page', 'gh pr create --base staging --head IMS-1-x', 'git pull origin main',
		'git fetch origin staging', 'git log origin/staging', 'gh pr view 4', 'git merge-tree --write-tree origin/staging HEAD',
		'git checkout -b IMS-2-test-page origin/main'];
	const own = new Set(['main', 'staging']); // a workspace whose dev-flow.json leaves testing open
	if (why('git push origin abc123:refs/heads/testing', own) || !why('git push origin staging', own)) blocked.push('protected list ignored');
	const bad = [...blocked.filter((c) => !why(c)), ...allowed.filter((c) => why(c))];
	console.log(bad.length ? `✗ wrong: ${bad.join(' | ')}` : `✓ guard ok (${blocked.length} blocked, ${allowed.length} allowed)`);
	process.exit(bad.length ? 1 : 0);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
	let input = '';
	process.stdin.on('data', (d) => (input += d));
	process.stdin.on('end', () => {
		let command = '';
		let cwd = process.cwd();
		try {
			const event = JSON.parse(input);
			command = event.tool_input?.command ?? '';
			cwd = event.cwd ?? cwd;
		} catch {}
		const reason = command && why(command, protectedFor(cwd));
		if (reason) {
			console.error(`Blocked by nawy safety rules: ${reason}`);
			process.exit(2);
		}
	});
}
