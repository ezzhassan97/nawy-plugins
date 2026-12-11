#!/usr/bin/env node
// Design-system check (eslint.design-system.config.mjs) on the lines this branch adds or changes, compared with
// origin/main. `--all` checks every line of every file; `--base <ref>` compares with another ref; file paths limit it.
import { ESLint } from 'eslint';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const args = process.argv.slice(2);
const all = args.includes('--all');
const baseIndex = args.indexOf('--base');
const baseRef = baseIndex >= 0 ? args[baseIndex + 1] : 'origin/main';
const onlyFiles = args.filter((arg, i) => !arg.startsWith('--') && (baseIndex < 0 || i !== baseIndex + 1));
const git = (...gitArgs) => execFileSync('git', gitArgs, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const isSource = (file) => /^src\/.*\.(ts|tsx)$/.test(file) && existsSync(file);

const base = all ? null : git('merge-base', 'HEAD', baseRef).trim();
const files = all
  ? ['src']
  : [
      ...git('diff', '--name-only', '--diff-filter=ACMR', base).split('\n'),
      ...git('ls-files', '--others', '--exclude-standard').split('\n'),
    ].filter((file, i, list) => isSource(file) && list.indexOf(file) === i && (!onlyFiles.length || onlyFiles.includes(file)));

/** Lines added or changed in a file since the base; null = every line (a new file). */
const changedLines = (file) => {
  const diff = git('diff', '-U0', base, '--', file);
  if (!diff) {
    return null;
  }
  const lines = new Set();
  for (const [, start, count] of diff.matchAll(/^@@ -\S+ \+(\d+)(?:,(\d+))? @@/gm)) {
    for (let n = 0; n < Number(count ?? 1); n += 1) {
      lines.add(Number(start) + n);
    }
  }
  return lines;
};

if (!files.length) {
  console.log('Design-system check: no changed source files.');
  process.exit(0);
}

const eslint = new ESLint({ overrideConfigFile: 'eslint.design-system.config.mjs', warnIgnored: false });
const results = await eslint.lintFiles(files);
let problems = 0;
for (const result of results) {
  const file = result.filePath.replace(`${process.cwd()}/`, '');
  const lines = all ? null : changedLines(file);
  const messages = result.messages.filter((m) => m.line && (!lines || lines.has(m.line)));
  if (!messages.length) {
    continue;
  }
  console.log(`\n${file}`);
  for (const m of messages) {
    console.log(`  ${m.line}:${m.column}  ${m.message}`);
  }
  problems += messages.length;
}

if (problems) {
  console.log(`\n✖ ${problems} design-system problem(s) in ${all ? 'src' : `lines changed since ${baseRef}`}.`);
  console.log('Use the shared component or token named above. If none fits, add it to the library first and ask the owner (see .agents/skills/{{product}}-design-system/SKILL.md).');
  process.exit(1);
}
console.log(`Design-system check passed (${all ? 'all of src' : `${files.length} changed file(s)`}).`);
