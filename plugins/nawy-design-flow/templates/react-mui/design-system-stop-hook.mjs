#!/usr/bin/env node
// Claude Code Stop hook (.claude/settings.json): before Claude ends a turn, runs the design-system check on the files
// it edited in that turn. Problems → Claude is sent back to fix them; a second failure in a row lets it stop and shows
// the problems to the person instead, so it never loops.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const input = JSON.parse(readFileSync(0, 'utf8') || '{}');
const root = dirname(dirname(fileURLToPath(import.meta.url)));
process.chdir(root);
const EDIT_TOOLS = new Set(['Edit', 'Write', 'MultiEdit', 'NotebookEdit']);

/** Files Claude edited since the person's last message, from the session transcript. */
const editedThisTurn = () => {
  if (!input.transcript_path || !existsSync(input.transcript_path)) {
    return [];
  }
  const entries = readFileSync(input.transcript_path, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      try {
        return JSON.parse(line);
      } catch {
        return null;
      }
    })
    .filter(Boolean);
  const isPersonMessage = (e) =>
    e.type === 'user' &&
    (typeof e.message?.content === 'string' || e.message?.content?.some?.((part) => part.type === 'text'));
  let start = 0;
  entries.forEach((e, i) => {
    if (isPersonMessage(e)) {
      start = i;
    }
  });
  const files = new Set();
  for (const e of entries.slice(start)) {
    for (const part of e.message?.content ?? []) {
      const path = part?.type === 'tool_use' && EDIT_TOOLS.has(part.name) ? part.input?.file_path : null;
      if (path) {
        files.add(relative(root, path));
      }
    }
  }
  return [...files].filter((file) => /^src\/.*\.(ts|tsx)$/.test(file) && existsSync(file));
};

const files = editedThisTurn();
if (!files.length) {
  process.exit(0);
}

let report = '';
try {
  execFileSync('node', ['scripts/check-design-system.mjs', ...files], { encoding: 'utf8', stdio: 'pipe' });
  process.exit(0);
} catch (error) {
  const lines = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim().split('\n');
  report = lines.length > 80 ? [...lines.slice(0, 70), '  …', ...lines.slice(-3)].join('\n') : lines.join('\n');
}

if (input.stop_hook_active) {
  process.stdout.write(JSON.stringify({ systemMessage: `Design-system check still fails on this turn's files:\n${report}` }));
  process.exit(0);
}
process.stdout.write(
  JSON.stringify({
    decision: 'block',
    reason: `The design-system check (yarn check:design-system) fails on files you edited this turn. Fix them with the shared components and tokens it names. If no shared component fits, stop and ask the person before building one in the library (.agents/skills/{{product}}-design-system/SKILL.md, "The check").\n\n${report}`,
  }),
);
process.exitCode = 0;
