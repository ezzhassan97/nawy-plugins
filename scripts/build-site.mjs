#!/usr/bin/env node
// Builds site/ (index.html + one page per plugin), the guide for the nawy plugins (organised like a skills catalogue), from the repo itself:
// .claude-plugin/marketplace.json, each plugin's plugin.json, and each skill's SKILL.md frontmatter + GUIDE.md.
// Zero dependencies, deterministic (no timestamps). One self-contained file; only the Poppins font is external.
//   node scripts/build-site.mjs            write site/ (warns about skills with no or invalid GUIDE.md)
//   node scripts/build-site.mjs --check    exit 1 if site/ is out of date (validate.sh runs this)
//   node scripts/build-site.mjs --strict   missing or invalid GUIDE.md is an error
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'site', 'index.html');
const REPO = 'ezzhassan97/nawy-plugins';
const args = new Set(process.argv.slice(2));
const CHECK = args.has('--check');
const STRICT = args.has('--strict');

// Per-plugin look and lifecycle. A new plugin works without an entry here (label from its name, navy, no flow strip).
// flow: the lifecycle chips in order; each chip filters to the skills listed (skills that don't exist are dropped).
const PLUGIN_UI = {
  'nawy-dev-flow': {
    label: 'Dev flow', accent: '#015C9A', ink: '#015C9A', soft: '#E8F0F7',
    categories: ['Get started', 'Build', 'Test and fix', 'Review and quality', 'Access and data', 'Help', 'Improve'],
    flow: [
      ['setup', ['setup', 'workspace']], ['access', ['access', 'db', 'help-access']], ['start', ['start']],
      ['build', ['conventions', 'diagnose']], ['review', ['review']], ['end (PR)', ['end', 'help-pr']],
      ['uat', ['uat-start', 'uat-end']], ['release check', ['release-check']],
    ],
  },
  'nawy-product-flow': {
    // ponytail: teal-ink #2F8F84 is 3.9:1 on white, so small text uses a darker teal (5.1:1); fills keep #2F8F84
    label: 'Product flow', accent: '#2F8F84', ink: '#277A71', soft: '#EAF7F5',
    categories: ['Get started', 'Discover and define', 'Design', 'Plan', 'Report', 'Measure', 'Launch', 'Help', 'Improve'],
    flow: [
      ['ideate', ['ideate', 'research', 'ai-opportunities']], ['prd', ['prd']], ['story', ['story', 'bug-report', 'backlog-grooming']],
      ['design', ['design', 'visual-spec']], ['plan', ['meeting-notes', 'sprint-plan', 'quarter-plan', 'roadmap']],
      ['review / report', ['weekly-review', 'standup', 'status-update', 'monthly-review', 'qbr', 'analytics', 'mixpanel-audit']],
      ['announce', ['release-announce', 'demo-video', 'publish']],
    ],
  },
  'nawy-design-flow': {
    // violet ink #6D28D9 is 7:1 on white; fills keep the lighter #7C3AED
    label: 'Design flow', accent: '#7C3AED', ink: '#6D28D9', soft: '#F3EEFF',
    categories: ['Get started', 'Understand', 'Design', 'Build', 'Guard', 'Help'],
    flow: [
      ['setup', ['setup']], ['scan', ['scan']], ['system', ['system']], ['library', ['library']],
      ['guard', ['guard']], ['migrate', ['migrate']],
    ],
  },
};
// Page order: product first (everyone), then design, then dev (people who build). Unlisted plugins go last.
const ORDER = ['nawy-product-flow', 'nawy-design-flow', 'nawy-dev-flow'];
const SECTIONS = { 'What it does': 'what', 'Use it when': 'when', 'Say': 'say', 'What you get': 'get', 'Example': 'example', 'Steps': 'steps', 'Good to know': 'notes' };

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const humanize = (n) => n.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
const plain = (s) => s.replace(/`([^`]*)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
const unquote = (s) => s.trim().replace(/^["“'](.*)["”']$/s, '$1').trim();

// --- frontmatter: simple `key: value` lines, quoted values, and folded `>` / `|` blocks ---
function frontmatter(text) {
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  const data = {}, lines = m[1].split('\n');
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v === '' || v === '>' || v === '|' || v === '>-' || v === '|-') {
      const block = [];
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) block.push(lines[++i].trim());
      v = block.join(' ');
    }
    data[kv[1]] = unquote(v);
  }
  return { data, body: m[2] };
}

// --- a tiny, safe markdown: paragraphs, - bullets, 1. lists, ```fences, `code`, **bold**, [links](https://…) ---
let skillIndex = new Map(); // "plugin/skill" -> true
function skillRef(code, plugin) {
  const full = code.match(/^\/?(nawy-[a-z-]+):([a-z0-9-]+)$/);
  if (full && skillIndex.has(`${full[1]}/${full[2]}`)) return `${full[1]}/${full[2]}`;
  if (!/^[a-z0-9-]+$/.test(code)) return null;
  if (skillIndex.has(`${plugin}/${code}`)) return `${plugin}/${code}`;
  for (const k of skillIndex.keys()) if (k.endsWith(`/${code}`)) return k;
  return null;
}
function inline(s, plugin) {
  return s.split(/(`[^`]+`)/).map((part) => {
    if (/^`[^`]+`$/.test(part)) {
      const code = part.slice(1, -1), ref = skillRef(code, plugin);
      return ref ? `<a class="skref" href="${pageFile(ref.split('/')[0])}#${ref}"><code>${esc(code)}</code></a>` : `<code>${esc(code)}</code>`;
    }
    return esc(part)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }).join('');
}
function md(text, plugin) {
  const out = [], lines = text.replace(/\r\n/g, '\n').split('\n');
  let para = [], list = null; // list: { tag, items: [] }
  const flush = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '), plugin)}</p>`), (para = []);
    if (list) out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i, plugin)}</li>`).join('')}</${list.tag}>`), (list = null);
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      flush();
      const code = [];
      while (i + 1 < lines.length && !/^\s*```/.test(lines[i + 1])) code.push(lines[++i]);
      i++;
      out.push(`<pre class="term"><code>${esc(code.join('\n'))}</code></pre>`);
      continue;
    }
    const b = line.match(/^\s*[-*]\s+(.*)$/), n = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (b || n) {
      const tag = b ? 'ul' : 'ol';
      if (para.length || (list && list.tag !== tag)) flush();
      list ||= { tag, items: [] };
      list.items.push((b || n)[1]);
    } else if (!line.trim()) flush();
    else if (list && /^\s+\S/.test(line)) list.items[list.items.length - 1] += ' ' + line.trim();
    else { if (list) flush(); para.push(line.trim()); }
  }
  flush();
  return out.join('');
}
const items = (text) => {
  const out = [];
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*(?:[-*]|\d+[.)])\s+(.*)$/);
    if (m) out.push(m[1]);
    else if (out.length && /^\s+\S/.test(line)) out[out.length - 1] += ' ' + line.trim();
  }
  return out;
};
const firstSentence = (s) => {
  const t = plain(s), m = t.match(/^(.+?[.!?])(\s|$)/);
  let r = (m ? m[1] : t).split(/ - | Use when /)[0];
  return r.length > 150 ? r.slice(0, 147).replace(/\s+\S*$/, '') + '…' : r;
};

function main() {
// --- read the repo ---
const market = JSON.parse(read('.claude-plugin/marketplace.json'));
const ours = market.plugins.filter((p) => typeof p.source === 'string' && p.source.startsWith('./'))
  .sort((a, b) => (ORDER.indexOf(a.name) + 1 || 99) - (ORDER.indexOf(b.name) + 1 || 99));
const raw = []; // { plugin, name, fm, guide }
for (const p of ours) {
  const dir = path.join(p.source, 'skills');
  if (!exists(dir)) continue;
  for (const name of fs.readdirSync(path.join(ROOT, dir)).sort()) {
    const skillMd = path.join(dir, name, 'SKILL.md');
    if (!exists(skillMd)) continue;
    if (/^Renamed\b/.test(frontmatter(read(skillMd)).data.description || '')) continue; // a kept-for-one-release stub
    const guidePath = path.join(dir, name, 'GUIDE.md');
    raw.push({ plugin: p.name, name, fm: frontmatter(read(skillMd)).data, guide: exists(guidePath) ? frontmatter(read(guidePath)) : null });
  }
}
skillIndex = new Map(raw.map((s) => [`${s.plugin}/${s.name}`, true]));

const missing = [], invalid = [];
const skills = raw.map(({ plugin, name, fm, guide }) => {
  const ui = PLUGIN_UI[plugin] || {};
  const desc = fm.description || '';
  const s = {
    plugin, name, cmd: `/${plugin}:${name}`, title: humanize(name), category: 'Other', who: [], desc: plain(desc), oneLine: firstSentence(desc),
    hint: fm['argument-hint'] || '', guide: false, say: [], what: '', when: '', get: '', example: '', steps: [], notes: '',
  };
  if (!guide) { missing.push(`${plugin}/${name}`); return s; }
  const { data, body } = guide, sec = {}, problems = [];
  for (const part of body.split(/^## +/m).slice(1)) {
    const nl = part.indexOf('\n'), head = (nl < 0 ? part : part.slice(0, nl)).trim();
    if (SECTIONS[head]) sec[SECTIONS[head]] = nl < 0 ? '' : part.slice(nl + 1).trim();
  }
  for (const k of ['title', 'category', 'who']) if (!data[k]) problems.push(`no ${k}`);
  for (const [h, k] of Object.entries(SECTIONS)) if (!sec[k]) problems.push(`no "## ${h}"`);
  if (data.category && ui.categories && !ui.categories.includes(data.category)) problems.push(`unknown category "${data.category}"`);
  if (problems.length) invalid.push(`${plugin}/${name} (${problems.join(', ')})`);
  Object.assign(s, {
    guide: true,
    title: data.title || s.title,
    category: data.category || 'Other',
    who: (data.who || '').split(/[|,/]/).map((w) => w.trim()).filter(Boolean),
    say: items(sec.say || '').map((x) => unquote(plain(x))),
    what: md(sec.what || '', plugin), when: md(sec.when || '', plugin), get: md(sec.get || '', plugin),
    example: md(sec.example || '', plugin), steps: items(sec.steps || '').map((x) => inline(x, plugin)), notes: md(sec.notes || '', plugin),
  });
  if (sec.what) s.oneLine = firstSentence(sec.what);
  return s;
});

const plugins = ours.map((p) => {
  const ui = PLUGIN_UI[p.name] || {};
  const pj = exists(path.join(p.source, '.claude-plugin/plugin.json')) ? JSON.parse(read(path.join(p.source, '.claude-plugin/plugin.json'))) : {};
  const mine = skills.filter((s) => s.plugin === p.name), names = new Set(mine.map((s) => s.name));
  const used = [...new Set(mine.map((s) => s.category))];
  const order = [...(ui.categories || []), ...used.filter((c) => c !== 'Other' && !(ui.categories || []).includes(c)).sort(), 'Other'];
  return {
    name: p.name, label: ui.label || humanize(p.name.replace(/^nawy-/, '')), accent: ui.accent || '#1E4164', ink: ui.ink || '#1E4164',
    soft: ui.soft || '#F5F7FA', version: pj.version || p.version || '', description: p.description || pj.description || '',
    count: mine.length, categories: order.filter((c) => used.includes(c)),
    flow: (ui.flow || []).map(([label, list]) => ({ label, skills: list.filter((n) => names.has(n)) })).filter((f) => f.skills.length),
  };
});

const thirdParty = market.plugins.filter((p) => !ours.includes(p)).map((p) => {
  const m = (p.description || '').match(/^Third party \(([^)]+)\):\s*(.*)$/s);
  const text = m ? m[2] : p.description || '';
  const [what, use = ''] = text.split(/(?=Used by )/);
  const src = p.source || {};
  const url = src.repo ? `https://github.com/${src.repo}` : (src.url || '').replace(/\.git$/, '');
  return { name: p.name, author: m ? m[1] : '', what: what.trim(), use: use.trim(), url };
});

// --- report ---
if (missing.length) console.warn(`${STRICT ? '✗' : '!'} ${missing.length} skill(s) have no GUIDE.md (shown from SKILL.md, category "Other"): ${missing.join(', ')}`);
if (invalid.length) console.warn(`${STRICT ? '✗' : '!'} ${invalid.length} GUIDE.md file(s) are incomplete:\n  ${invalid.join('\n  ')}`);
if (STRICT && (missing.length || invalid.length)) process.exit(1);

const changes = exists('CHANGELOG.md') ? read('CHANGELOG.md').split(/^## +/m).slice(1, 4).map((c) => {
  const nl = c.indexOf('\n');
  return { title: c.slice(0, nl).trim(), html: md(c.slice(nl + 1).replace(/^Update:.*$/m, '').trim(), '') };
}) : [];
const data = { version: market.metadata?.version || '', repo: REPO, owner: market.owner?.name || 'the owner', marketplace: market.name, plugins, skills, thirdParty, changes };
const files = pages(data);
const SITE = path.dirname(OUT);
const n = `${skills.length} skills, ${skills.filter((s) => s.guide).length} with a guide`;
if (CHECK) {
  const stale = Object.entries(files).filter(([f, html]) => !fs.existsSync(path.join(SITE, f)) || fs.readFileSync(path.join(SITE, f), 'utf8') !== html).map(([f]) => f);
  const extra = fs.existsSync(SITE) ? fs.readdirSync(SITE).filter((f) => f.endsWith('.html') && !files[f]) : [];
  if (stale.length || extra.length) {
    console.error(`✗ site/ is out of date (${[...stale, ...extra].join(', ')}): run \`node scripts/build-site.mjs\` and commit site/`);
    process.exit(1);
  }
  console.log(`✓ site/ is up to date (${Object.keys(files).length} pages, ${n})`);
} else {
  fs.mkdirSync(SITE, { recursive: true });
  for (const f of fs.readdirSync(SITE)) if (f.endsWith('.html') && !files[f]) fs.rmSync(path.join(SITE, f));
  for (const [f, html] of Object.entries(files)) fs.writeFileSync(path.join(SITE, f), html);
  console.log(`✓ wrote site/ (${Object.keys(files).join(', ')}; ${n})`);
}

}

// ======================================================================================================================
// The guide: an overview page (intro, install, the three plugins, rules, changes) and one page per plugin, with tabs
// across the top. Organised like a skills catalogue; each skill is a row that opens in place (native <details>).
// The only script: copy buttons and opening the row a link points at.
const pageFile = (plugin) => `${plugin.replace(/^nawy-/, '')}.html`; // nawy-product-flow → product-flow.html

function pages(D) {
  const out = { 'index.html': shell(D, 'index', 'Nawy Plugins for Claude Code', overview(D)) };
  for (const p of D.plugins) out[pageFile(p.name)] = shell(D, p.name, `${p.label} · Nawy Plugins`, pluginPage(D, p), p);
  return out;
}

const copyBtn = (c) => `<button type="button" class="copy" data-copy="${esc(c)}" aria-label="Copy ${esc(c)}">Copy</button>`;
const cmdLi = (c) => `<li class="cmd"><code>${esc(c)}</code>${copyBtn(c)}</li>`;

function shell(D, active, title, body, p) {
  const logo = LOGO.replace(/^<svg /, '<svg class="logo" role="img" aria-label="Nawy" focusable="false" ');
  const tab = (href, label, key, acc) =>
    `<a href="${href}"${key === active ? ' aria-current="page"' : ''}${acc ? ` style="--acc:${acc}"` : ''}>${esc(label)}</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(title)}</title>
<meta name="description" content="Product, design and dev flows for Nawy's product squad in Claude Code: every skill, what to type, what you get.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap">
<style>${STYLE}</style>
</head>
<body${p ? ` style="--acc:${p.accent};--ink:${p.ink};--soft:${p.soft}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap top-in">
  <a class="brand" href="index.html" aria-label="Nawy Plugins, overview">${logo}<span class="brand-sep" aria-hidden="true"></span><span>Plugins</span></a>
  <span class="chip">v${esc(D.version)}</span>
</div>
<nav class="tabs wrap" aria-label="Pages">${tab('index.html', 'Overview', 'index')}${D.plugins.map((x) => tab(pageFile(x.name), x.label, x.name, x.accent)).join('')}</nav>
</header>
<main class="wrap" id="main">
${body}
</main>
<footer class="foot wrap"><a href="https://github.com/${esc(D.repo)}" target="_blank" rel="noopener">github.com/${esc(D.repo)}</a> · owner ${esc(D.owner)}</footer>
<script>
document.addEventListener('click', async (e) => {
  const b = e.target.closest('.copy'); if (!b) return;
  e.preventDefault();
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { b.textContent = 'Select it'; }
  setTimeout(() => (b.textContent = 'Copy'), 1500);
});
const openHash = () => { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); } };
addEventListener('hashchange', openHash); openHash();
</script>
</body>
</html>
`;
}

function overview(D) {
  const mp = D.marketplace;
  const install = [`/plugin marketplace add ${D.repo}`, ...D.plugins.map((p) => `/plugin install ${p.name}@${mp}`), '/reload-plugins'];
  const update = [`/plugin marketplace update ${mp}`, '/reload-plugins'];
  return `
  <section class="hero">
    <h1>Nawy Plugins for Claude Code</h1>
    <p class="lead">Three plugins for Nawy's product squad: run the product side, keep one design system without a designer, and build in the real repos up to a pull request. Install once, then type a slash command or just say what you need.</p>
    <div class="box update" id="update"><h3>Already installed? Update to v${esc(D.version)}</h3>
      <ol class="cmds">${update.map(cmdLi).join('')}</ol>
      <p class="muted">Run inside Claude Code. New here? <a href="#install">Install steps</a> · <a href="#changes">What changed</a></p></div>
  </section>

  <section aria-labelledby="plugins-h">
    <h2 id="plugins-h">The three plugins</h2>
    <div class="cards">${D.plugins.map((p, i) => `
      <a class="card" href="${pageFile(p.name)}" style="--acc:${p.accent};--ink:${p.ink};--soft:${p.soft}">
        <span class="num">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(p.label)}</h3>
        <p>${esc(p.description)}</p>
        <span class="meta">${p.count} skills · start with <code>/${esc(p.name)}:setup</code></span>
      </a>`).join('')}
    </div>
  </section>

  <section id="install" aria-labelledby="install-h">
    <h2 id="install-h">Install</h2>
    <ol class="steps">
      <li><b>Get access.</b> The repo <a href="https://github.com/${esc(D.repo)}" target="_blank" rel="noopener">${esc(D.repo)}</a> is private: send ${esc(D.owner)} your GitHub username and accept the invite.</li>
      <li><b>Have Claude Code.</b> The desktop app (Code tab) or the <code>claude</code> terminal app, signed in.</li>
      <li><b>Inside Claude Code, run these</b> (install all three; each is small):
        <ol class="cmds">${install.map(cmdLi).join('')}</ol></li>
      <li><b>Set up once.</b> Run <code>/nawy-product-flow:setup</code>. It asks your product, Jira board, GitHub account and how you like to work, checks your Mac's tools, and offers the dev and design setups when you need them.</li>
      <li><b>Lost?</b> <code>/nawy-product-flow:help</code> shows every command.</li>
    </ol>
    <p class="muted">Already installed? <a href="#update">Update to the latest version</a>.</p>
  </section>

  <section id="rules" aria-labelledby="rules-h">
    <h2 id="rules-h">Rules that never bend</h2>
    <ul class="rules">
      <li><b>Always ends in a pull request</b> for the tech lead to review.</li>
      <li><b>Never merges or approves</b>, never pushes to testing, staging, main or prod, never deploys.</li>
      <li><b>No secrets in chat</b>: passwords and keys stay out of the conversation.</li>
      <li><b>Asks first</b>: nothing is sent, posted or written to Jira without your yes.</li>
    </ul>
  </section>

  ${D.thirdParty.length ? `<section aria-labelledby="built-h">
    <h2 id="built-h">Built on</h2>
    <ul class="built">${D.thirdParty.map((t) => `<li>${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.name)}</a>` : `<b>${esc(t.name)}</b>`}${t.author ? ` <span class="muted">by ${esc(t.author)}</span>` : ''}: ${esc(t.what)}${t.use ? ` <span class="muted">${esc(t.use)}</span>` : ''}</li>`).join('')}</ul>
  </section>` : ''}

  <section aria-labelledby="improve-h">
    <h2 id="improve-h">Improve it</h2>
    <ul class="rules">
      <li><b>Just say it</b> in any session: <q>remember this for everyone</q>. The <code>improve-flow</code> skill writes the change and opens a pull request to the repo.</li>
      <li><b>Or edit it</b>: change a skill's <code>SKILL.md</code> and <code>GUIDE.md</code>, run <code>sh scripts/validate.sh</code>, open a pull request. The owner reviews and merges.</li>
      <li><b>These pages</b> rebuild from the repo on every merge to <code>main</code>.</li>
    </ul>
  </section>

  <section id="changes" aria-labelledby="changes-h">
    <h2 id="changes-h">Changes</h2>
    ${D.changes.map((c) => `<article class="change"><h3>${esc(c.title)}</h3>${c.html}</article>`).join('')}
    <p><a href="https://github.com/${esc(D.repo)}/blob/main/CHANGELOG.md" target="_blank" rel="noopener">Full changelog</a></p>
  </section>`;
}

function pluginPage(D, p) {
  const mine = D.skills.filter((s) => s.plugin === p.name);
  const sec = (h, html) => (html ? `<h4>${h}</h4>${html}` : '');
  const row = (s) => `
      <details class="sk" id="${esc(s.plugin)}/${esc(s.name)}">
        <summary><span class="sk-cmd"><code>${esc(s.cmd)}</code>${s.hint ? ` <span class="hint">${esc(s.hint)}</span>` : ''}</span>
          <span class="sk-title">${esc(s.title)}</span><span class="sk-one">${esc(s.oneLine)}</span></summary>
        <div class="sk-body">
          ${s.guide ? '' : `<p>${esc(s.desc)}</p>`}
          ${sec('What it does', s.what)}${sec('Use it when', s.when)}
          ${s.say.length ? `<h4>Say</h4><ul class="say">${s.say.map((x) => `<li><q>${esc(x)}</q>${copyBtn(x)}</li>`).join('')}</ul>` : ''}
          ${sec('What you get', s.get)}${sec('Example', s.example)}
          ${s.steps.length ? `<h4>Steps</h4><ol>${s.steps.map((x) => `<li>${x}</li>`).join('')}</ol>` : ''}
          ${sec('Good to know', s.notes)}
          ${s.who.length ? `<p class="who">For: ${s.who.map(esc).join(', ')}</p>` : ''}
        </div>
      </details>`;
  return `
  <section class="hero plugin-hero">
    <p class="kicker">v${esc(p.version)} · ${p.count} skills</p>
    <h1>${esc(p.label)}</h1>
    <p class="lead">${esc(p.description)}</p>
    <div class="pair">
      <div><h3>Install</h3><ol class="cmds">${cmdLi(`/plugin install ${p.name}@${D.marketplace}`)}</ol></div>
      <div><h3>Update</h3><ol class="cmds">${[`/plugin marketplace update ${D.marketplace}`, '/reload-plugins'].map(cmdLi).join('')}</ol></div>
    </div>
    <p class="start">Start with <code>/${esc(p.name)}:setup</code> · lost? <code>/${esc(p.name)}:help</code></p>
    ${p.flow.length ? `<p class="flow" aria-label="The usual order">${p.flow.map((f) => `<a href="#${esc(p.name)}/${esc(f.skills[0])}">${esc(f.label)}</a>`).join('<span aria-hidden="true">→</span>')}</p>` : ''}
  </section>
  <section class="plugin" aria-label="Skills">
    ${p.categories.map((c, i) => `
    <h2 class="cat"><span class="num">${String(i + 1).padStart(2, '0')}</span>${esc(c)}</h2>
    <div class="rows">${mine.filter((s) => s.category === c).map(row).join('')}
    </div>`).join('')}
  </section>`;
}

// The Nawy wordmark (from the product workspace site's assets), inlined so the page is one file.
const LOGO = `<svg width="158" height="42" viewBox="0 0 158 42" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M39.6093 1.0247C39.9163 1.0247 40.1795 0.980936 40.4427 0.980936C42.5044 0.980936 44.6099 0.980936 46.6715 0.980936C47.2417 0.980936 47.5926 1.15599 47.8997 1.63739C51.6282 7.4142 55.3567 13.1472 59.0851 18.8803C59.2606 19.1429 59.4799 19.4054 59.6554 19.7118C59.7431 19.668 59.8308 19.668 59.8747 19.6243C59.8747 19.3179 59.8747 19.0116 59.8747 18.7052C59.8747 13.1035 59.8747 7.45796 59.8747 1.85621C59.8747 1.15599 60.094 0.937172 60.7959 0.980936C63.0768 1.0247 65.3578 0.980936 67.7264 0.980936C67.7264 11.4842 67.7264 21.9437 67.7264 32.4908C67.4633 32.4908 67.2001 32.5345 66.893 32.5345C64.8314 32.5345 62.7259 32.5345 60.6643 32.5345C60.094 32.5345 59.7431 32.3595 59.4361 31.8781C55.7076 26.1013 51.9352 20.3245 48.1629 14.5477C48.0313 14.3289 47.8558 14.11 47.6804 13.8912C47.5926 13.935 47.5488 13.935 47.461 13.9787C47.461 20.1494 47.461 26.3201 47.461 32.5783C44.7853 32.5783 42.1973 32.5783 39.5654 32.5783C39.6093 22.0313 39.6093 11.5717 39.6093 1.0247Z" fill="#1E4164"/>
<path d="M133.743 9.51508C132.821 12.0534 131.944 14.5041 131.067 16.9549C129.268 21.9002 127.426 26.8893 125.628 31.8783C125.408 32.4472 125.189 32.6223 124.575 32.6223C122.776 32.5785 120.978 32.5785 119.136 32.6223C118.478 32.6223 118.215 32.4472 117.995 31.8346C116.723 28.1146 115.407 24.3947 114.091 20.6748C114.004 20.3685 113.872 20.1059 113.696 19.5807C113.477 20.1497 113.346 20.4998 113.258 20.8061C111.986 24.4823 110.67 28.1584 109.442 31.8346C109.266 32.4035 109.003 32.6661 108.389 32.6223C106.547 32.5785 104.66 32.5785 102.818 32.6223C102.379 32.6223 102.072 32.5348 101.897 32.0534C99.1335 24.6135 96.4577 17.305 93.782 9.95272C93.7381 9.82143 93.6943 9.69013 93.6504 9.47132C93.9574 9.42755 94.1768 9.42755 94.44 9.42755C96.4139 9.42755 98.4316 9.47132 100.406 9.42755C101.02 9.42755 101.283 9.64637 101.458 10.2153C102.686 14.1978 103.915 18.1803 105.187 22.119C105.318 22.4691 105.406 22.8192 105.582 23.3444C105.713 23.0381 105.801 22.863 105.845 22.6879C107.205 18.4866 108.564 14.3291 109.88 10.1278C110.056 9.55884 110.319 9.38379 110.889 9.38379C112.688 9.42755 114.486 9.42755 116.328 9.38379C116.942 9.38379 117.206 9.60261 117.381 10.1715C118.653 14.2853 120.013 18.3553 121.329 22.4254C121.417 22.6442 121.504 22.9068 121.68 23.3444C122.338 21.2 122.952 19.3181 123.566 17.3925C124.356 14.9418 125.101 12.491 125.891 10.0402C126.022 9.64637 126.11 9.38379 126.637 9.38379C128.83 9.42755 131.067 9.38379 133.26 9.38379C133.436 9.42755 133.523 9.47132 133.743 9.51508Z" fill="#1E4164"/>
<path d="M94.2205 32.4907C91.6325 32.4907 89.1322 32.4907 86.5442 32.4907C86.5442 31.8343 86.5442 31.1778 86.5442 30.5651C86.4126 30.5214 86.3249 30.5214 86.3249 30.5214C82.421 34.4163 74.9201 33.4973 71.2794 28.6395C67.8141 24.0443 68.165 16.3419 72.1128 12.2281C75.5342 8.68329 81.2805 7.85178 85.1406 10.3901C85.5792 10.6964 85.974 11.0465 86.5003 11.4404C86.5003 10.7402 86.5003 10.0837 86.5003 9.38351C89.1322 9.38351 91.6764 9.38351 94.2644 9.38351C94.2205 17.1734 94.2205 24.7883 94.2205 32.4907ZM76.4992 20.9371C76.4992 23.9568 78.6486 26.145 81.5875 26.145C84.5703 26.145 86.6758 24.0006 86.6758 20.9371C86.6758 17.8737 84.5703 15.7292 81.5875 15.7292C78.6486 15.773 76.4992 17.9612 76.4992 20.9371Z" fill="#1E4164"/>
<path d="M144.753 23.5193C145.718 21.0685 146.551 18.8365 147.428 16.6046C148.262 14.4164 149.095 12.1845 150.016 9.99628C150.104 9.7337 150.499 9.47112 150.718 9.42735C152.999 9.38359 155.28 9.38359 157.605 9.42735C157.693 9.42735 157.824 9.47112 158 9.51488C157.912 9.82123 157.824 10.0838 157.693 10.3464C153.526 20.2807 149.315 30.2589 145.147 40.1932C144.884 40.8059 144.577 41.0247 143.919 41.0247C141.726 40.981 139.577 41.0247 137.252 41.0247C137.559 40.2807 137.822 39.6681 138.085 39.0116C138.963 36.9985 139.884 35.0291 140.673 33.016C140.849 32.6221 140.849 32.0532 140.673 31.6593C137.691 24.5258 134.708 17.3923 131.681 10.2589C131.593 10.04 131.506 9.82123 131.374 9.47112C131.725 9.42735 131.988 9.42735 132.251 9.42735C134.269 9.42735 136.287 9.47112 138.305 9.42735C139.006 9.42735 139.314 9.64617 139.533 10.2589C141.068 14.3289 142.691 18.4427 144.27 22.5127C144.446 22.7315 144.533 22.9941 144.753 23.5193Z" fill="#1E4164"/>
<path d="M19.3004 13.2785V1.33105H0C0 1.41858 0 1.50611 0 1.59364C0 6.01377 1.53526 10.0838 4.03554 13.2785H12.3698H19.3004Z" fill="#7DCBC1"/>
<path d="M19.3877 13.2783V28.2455C22.6775 30.9151 26.8447 32.5343 31.4066 32.5343C31.4943 32.5343 31.582 32.5343 31.6698 32.5343V13.2783H19.3877Z" fill="#FF5E00"/>
<path d="M13.4227 19.7116C9.65036 18.5737 6.40438 16.298 4.0357 13.2783H0.0878906C0.0878906 13.3658 0.0878906 13.4534 0.0878906 13.5409C0.0878906 24.0442 8.59761 32.5343 19.1251 32.5343C19.2128 32.5343 19.3006 32.5343 19.3883 32.5343V28.2893C16.6687 26.0573 14.5632 23.1251 13.4227 19.7116Z" fill="#015C9A"/>
<path d="M13.4222 19.7116C12.7642 17.786 12.3694 15.6853 12.3694 13.5409C12.3694 13.4534 12.3694 13.3658 12.3694 13.2783H4.03516C6.40384 16.298 9.64981 18.5737 13.4222 19.7116Z" fill="#00BDCF"/>
<path d="M26.4498 10.2151C28.9063 10.2151 30.8802 8.24572 30.8802 5.79495V1.33105H26.4498C23.9934 1.33105 22.0195 3.30042 22.0195 5.75119C22.0195 8.20195 23.9934 10.2151 26.4498 10.2151Z" fill="#7DCBC1"/>
<path d="M19.3007 13.2783H12.3701C12.3701 13.3658 12.3701 13.4534 12.3701 13.5409C12.3701 15.6853 12.721 17.786 13.4229 19.7116C14.6072 23.0814 16.6688 26.0573 19.3884 28.2455V13.2783H19.3007Z" fill="#FF3A00"/>
</svg>`;

// Nawy brand tokens, copied from the product workspace site (ims-nawy product-workspace/site/assets/nawy.css). Light only.
const STYLE = `
:root{--navy:#1E4164;--blue:#015C9A;--muted:#5B6573;--line:#E6E6E6;--line-2:#D3D8DE;--soft:#F5F7FA;
--font:Poppins,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
--acc:var(--navy);--ink:var(--navy)}
*,*::before,*::after{box-sizing:border-box}
html{scroll-padding-top:72px}
body{margin:0;background:#fff;color:var(--navy);font:400 15px/1.6 var(--font);-webkit-font-smoothing:antialiased}
a{color:var(--blue)}
:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
h1,h2,h3,h4{margin:0;font-weight:600;line-height:1.25;text-wrap:balance}
p{margin:0}
code{font-family:var(--mono);font-size:.86em;background:var(--soft);padding:1px 5px;border-radius:4px}
q{quotes:"\\201C" "\\201D"}
.muted{color:var(--muted)}
.skip{position:absolute;left:8px;top:-40px;z-index:50;padding:6px 10px;background:var(--navy);color:#fff;border-radius:8px}
.skip:focus{top:8px}
.wrap{max-width:760px;margin:0 auto;padding:0 24px}

.top{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.96);border-bottom:1px solid var(--line)}
.top-in{display:flex;align-items:center;gap:12px;min-height:56px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:10px;color:var(--navy);text-decoration:none;font-weight:600}
.logo{height:18px;width:auto;display:block}
.brand-sep{width:1px;height:18px;background:var(--line-2)}
.chip{font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:1px 8px}
.top nav{margin-left:auto;display:flex;gap:16px;font-size:14px}
.top nav a{color:var(--muted);text-decoration:none}
.top nav a:hover{color:var(--navy)}

main section{padding:40px 0;border-bottom:1px solid var(--line)}
main section:last-child{border-bottom:0}
.hero{padding-top:56px}
h1{font-size:clamp(30px,5vw,42px);letter-spacing:-.01em}
h2{font-size:24px;margin-bottom:16px}
h2.big{font-size:30px}
.lead{color:var(--muted);font-size:16px;margin-top:12px;max-width:62ch}
.stats{list-style:none;display:flex;flex-wrap:wrap;gap:8px 24px;margin:24px 0 0;padding:0;font-size:14px;color:var(--muted)}
.stats a{color:inherit;text-decoration:none;border-bottom:2px solid var(--acc)}
.stats b{color:var(--navy);font-size:20px;margin-right:4px}

.steps{margin:0;padding-left:20px;display:grid;gap:14px}
.steps>li::marker{font-weight:600}
.cmds{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}
.cmd,.say li{display:flex;align-items:center;gap:8px;justify-content:space-between}
.cmd{background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:6px 6px 6px 12px}
.cmd code{background:none;padding:0;overflow-wrap:anywhere}
.copy{flex:none;font:500 12px var(--font);color:var(--blue);background:#fff;border:1px solid var(--line-2);border-radius:6px;padding:3px 10px;cursor:pointer}
.copy:hover{border-color:var(--blue)}
.box{margin-top:24px;padding:16px;border:1px solid var(--line);border-radius:12px}
.box h3{font-size:15px}

.plugin{padding:32px 0 8px;border:0}
.ph{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;border-top:3px solid var(--acc);padding-top:16px}
.num{font:500 13px var(--mono);color:var(--muted)}
.ph h2{margin:0;font-size:24px;color:var(--ink)}
.ver{margin-left:auto;font-size:13px;color:var(--muted)}
.pdesc{color:var(--muted);margin-top:8px}
.start{margin-top:10px;font-size:14px}
.flow{margin-top:12px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;color:var(--muted)}
.flow a{color:var(--ink);background:var(--soft);border-radius:999px;padding:2px 10px;text-decoration:none}
.plugin h3{margin:28px 0 4px;font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}

.sk{border-bottom:1px solid var(--line)}
.sk summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr auto;gap:2px 16px;padding:14px 0;position:relative}
.sk summary::-webkit-details-marker{display:none}
.sk summary::after{content:"→";grid-column:2;grid-row:1/4;align-self:center;color:var(--muted);transition:transform .15s}
.sk[open] summary::after{transform:rotate(90deg)}
.sk summary:hover .sk-title{color:var(--blue)}
.sk-cmd{font-size:13px;color:var(--muted)}
.sk-cmd code{background:none;padding:0;color:var(--ink)}
.hint{font-family:var(--mono);font-size:12px}
.sk-title{font-weight:600;font-size:16px}
.sk-one{color:var(--muted);font-size:14px}
.sk-body{padding:4px 0 20px;display:grid;gap:8px;font-size:14px}
.sk-body h4{font-size:13px;margin-top:8px;color:var(--ink)}
.sk-body ul,.sk-body ol{margin:0;padding-left:20px}
.sk-body pre{margin:0;background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:12px;overflow:auto;font:12px/1.5 var(--mono)}
.sk-body pre code{background:none;padding:0}
.say{list-style:none;padding:0!important;display:grid;gap:6px}
.say q{font-style:italic}
.who{color:var(--muted);font-size:13px}

.rules,.built{margin:0;padding-left:20px;display:grid;gap:8px}
.change{padding:12px 0;border-top:1px solid var(--line);font-size:14px;display:grid;gap:6px}
.change h3{font-size:15px}
.change ul{margin:0;padding-left:20px}
.foot{padding:32px 24px 48px;color:var(--muted);font-size:13px}
.tabs{display:flex;gap:4px;overflow-x:auto;margin-top:-4px}
.tabs a{flex:none;padding:8px 12px 10px;color:var(--muted);text-decoration:none;font-size:14px;font-weight:500;border-bottom:3px solid transparent}
.tabs a:hover{color:var(--navy)}
.tabs a[aria-current="page"]{color:var(--navy);border-bottom-color:var(--acc,var(--navy))}
.cards{display:grid;gap:12px}
.card{display:grid;gap:6px;padding:18px 20px;border:1px solid var(--line);border-left:4px solid var(--acc);border-radius:12px;color:var(--navy);text-decoration:none}
.card:hover{border-color:var(--acc);background:var(--soft)}
.card h3{font-size:20px;color:var(--ink)}
.card p{color:var(--muted);font-size:14px}
.card .meta{font-size:13px;color:var(--muted)}
.kicker{font-size:13px;color:var(--muted);margin-bottom:8px}
.plugin-hero h1{color:var(--ink)}
.narrow{max-width:520px;margin-top:20px}
h2.cat{display:flex;align-items:baseline;gap:10px;margin:32px 0 4px;font-size:18px;color:var(--ink)}
h2.cat:first-child{margin-top:8px}
.update{margin-top:24px;border-color:var(--acc,var(--navy));background:var(--soft)}
.update .cmd{background:#fff}
.update p{margin-top:10px;font-size:13px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px}
.pair h3{font-size:13px;color:var(--muted);font-weight:500;margin-bottom:-4px}
@media (max-width:560px){.pair{grid-template-columns:1fr}.sk summary{grid-template-columns:1fr}.sk summary::after{display:none}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
`;

main();
