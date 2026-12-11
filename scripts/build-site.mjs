#!/usr/bin/env node
// Builds site/index.html, the reference site for the nawy plugins, from the repo itself:
// .claude-plugin/marketplace.json, each plugin's plugin.json, and each skill's SKILL.md frontmatter + GUIDE.md.
// Zero dependencies, deterministic (no timestamps). One self-contained file; only the Poppins font is external.
//   node scripts/build-site.mjs            write site/index.html (warns about skills with no or invalid GUIDE.md)
//   node scripts/build-site.mjs --check    exit 1 if site/index.html is out of date (validate.sh runs this)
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
      ['ideate', ['ideate', 'ai-opportunities']], ['prd', ['prd']], ['story', ['story', 'backlog-grooming']],
      ['design', ['design', 'visual-spec']], ['plan', ['quarter-plan', 'roadmap']],
      ['review / report', ['review', 'standup', 'monthly-review', 'qbr', 'analytics', 'mixpanel-audit']],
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
      return ref ? `<a class="skref" href="#${ref}"><code>${esc(code)}</code></a>` : `<code>${esc(code)}</code>`;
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
const ours = market.plugins.filter((p) => typeof p.source === 'string' && p.source.startsWith('./'));
const raw = []; // { plugin, name, fm, guide }
for (const p of ours) {
  const dir = path.join(p.source, 'skills');
  if (!exists(dir)) continue;
  for (const name of fs.readdirSync(path.join(ROOT, dir)).sort()) {
    const skillMd = path.join(dir, name, 'SKILL.md');
    if (!exists(skillMd)) continue;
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
    plugin, name, title: humanize(name), category: 'Other', who: [], desc: plain(desc), oneLine: firstSentence(desc),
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

const data = { version: market.metadata?.version || '', repo: REPO, marketplace: market.name, plugins, skills, thirdParty };
const html = page(data);

if (CHECK) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (current !== html) {
    console.error('✗ site/index.html is out of date: run `node scripts/build-site.mjs` and commit site/index.html');
    process.exit(1);
  }
  console.log(`✓ site/index.html is up to date (${skills.length} skills, ${skills.filter((s) => s.guide).length} with a guide)`);
} else {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, html);
  console.log(`✓ wrote site/index.html (${skills.length} skills, ${skills.filter((s) => s.guide).length} with a guide)`);
}

}

// ======================================================================================================================
function page(D) {
  const logo = LOGO
    .replace(/^<svg /, '<svg class="logo" role="img" aria-label="Nawy" focusable="false" ');
  const mp = D.marketplace;
  const install = [`/plugin marketplace add ${D.repo}`, ...D.plugins.map((p) => `/plugin install ${p.name}@${mp}`)];
  const update = [`/plugin marketplace update ${mp}`, '/reload-plugins'];
  const cmd = (c) => `<li class="cmdline"><code>${esc(c)}</code><button type="button" class="copy" data-copy="${esc(c)}" aria-label="Copy ${esc(c)}">Copy</button></li>`;
  const json = JSON.stringify(D).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nawy Plugins</title>
<meta name="description" content="Dev, Product and Design flow for Claude Code: every skill, what to say, what you get.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap">
<style>${STYLE}</style>
</head>
<body>
<a class="skip" href="#catalogue">Skip to skills</a>
<header class="top" id="top">
  <div class="top-in">
    <a class="brand" href="#" aria-label="Nawy Plugins, top">${logo}<span class="brand-sep" aria-hidden="true"></span><h1><span class="sr">Nawy </span>Plugins</h1></a>
    <span class="chip ver" title="Marketplace version">v${esc(D.version)}</span>
    <div class="tools">
      <label class="search">
        <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m13 13 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        <input id="q" type="search" placeholder="Search skills" aria-label="Search skills" autocomplete="off"><kbd aria-hidden="true">/</kbd></label>
      <div class="seg" role="group" aria-label="Plugin">
        <button type="button" data-plugin="all" aria-pressed="true">All</button>
        ${D.plugins.map((p) => `<button type="button" data-plugin="${esc(p.name)}" aria-pressed="false" style="--acc:${p.accent};--ink:${p.ink}" aria-label="${esc(p.label)}"><i class="dot" aria-hidden="true"></i><span class="long">${esc(p.label)}</span><span class="short" aria-hidden="true">${esc(p.label.split(' ')[0])}</span></button>`).join('')}
      </div>
    </div>
  </div>
</header>

<main id="main">
  <section class="hero" aria-labelledby="hero-h">
    <div class="hero-intro">
      <h2 id="hero-h">Dev, Product and Design flow for Claude Code</h2>
      <p>Three plugins that take a Nawy product person from an idea to a story, a design system and a pull request. Pick a skill, say the line, get the result.</p>
      <ul class="counts">${D.plugins.map((p) => `<li style="--acc:${p.accent};--ink:${p.ink};--soft:${p.soft}"><b>${p.count}</b> ${esc(p.label.toLowerCase())} skills</li>`).join('')}</ul>
    </div>
    <div class="panel">
      <h3>Install <span class="muted">inside Claude Code</span></h3>
      <ol class="cmds">${install.map(cmd).join('')}</ol>
      <p class="then">Then say <q>I'm new, set me up</q></p>
    </div>
    <div class="panel">
      <h3>Update <span class="muted">when a new version ships</span></h3>
      <ol class="cmds">${update.map(cmd).join('')}</ol>
    </div>
  </section>

  <section class="flows" aria-label="How the work flows" id="flows"></section>

  <section class="catalogue" id="catalogue" aria-labelledby="cat-h">
    <div class="filters">
      <h2 id="cat-h" class="sr">Skills</h2>
      <div class="chips" id="cats" role="group" aria-label="Category"></div>
      <div class="chips" id="whos" role="group" aria-label="Who it is for"></div>
      <p class="result" id="result" aria-live="polite"></p>
    </div>
    <div id="list"></div>
  </section>

  <section class="rules" aria-labelledby="rules-h">
    <h2 id="rules-h">Rules that never bend</h2>
    <ul>
      <li><b>Always ends in a PR</b> for the tech lead to review.</li>
      <li><b>Never merges or approves</b>, never pushes to testing, staging, main or prod.</li>
      <li><b>No secrets in chat</b>: passwords and keys stay out of the conversation.</li>
      <li><b>Asks first</b>: nothing is sent or written to Jira without your yes.</li>
    </ul>
  </section>

  <section class="built" aria-labelledby="built-h">
    <h2 id="built-h">Built on</h2>
    <table>
      <thead><tr><th scope="col">Plugin</th><th scope="col">By</th><th scope="col">What it does</th><th scope="col">We use it for</th></tr></thead>
      <tbody>${D.thirdParty.map((t) => `<tr><th scope="row">${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.name)}</a>` : esc(t.name)}</th><td>${esc(t.author)}</td><td>${esc(t.what)}</td><td>${esc(t.use.replace(/^Used by /, ''))}</td></tr>`).join('')}</tbody>
    </table>
  </section>
</main>

<footer class="foot" id="improve" aria-labelledby="improve-h">
  <h2 id="improve-h">Improve it</h2>
  <div class="ways">
    <div><h3>Just say it</h3><p>In any session say <q>remember this for everyone</q>. The <a class="skref" href="#nawy-dev-flow/improve-flow"><code>improve-flow</code></a> skill writes the change and opens a PR to this repo.</p></div>
    <div><h3>Edit it yourself</h3><ol>
      <li>Edit <code>SKILL.md</code> and its <code>GUIDE.md</code> (a new skill needs both).</li>
      <li>Bump the version, run <code>sh scripts/validate.sh</code>.</li>
      <li>Open a PR to <code>main</code>. The owner reviews and merges.</li></ol></div>
    <div><h3>This page</h3><p>Rebuilds itself from the repo on every merge to <code>main</code>. Locally: <code>node scripts/build-site.mjs</code>.</p>
      <p><a href="https://github.com/${esc(D.repo)}" target="_blank" rel="noopener">github.com/${esc(D.repo)}</a></p></div>
  </div>
</footer>

<div class="scrim" id="scrim" hidden></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="d-title" hidden></aside>
<div class="sr" id="live" aria-live="polite"></div>

<script>const DATA = ${json};
(${client.toString()})(DATA);</script>
</body>
</html>
`;
}

// Runs in the browser (inlined with Function.toString), never in Node.
function client(D) {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const P = Object.fromEntries(D.plugins.map((p) => [p.name, p]));
  const byKey = {};
  for (const s of D.skills) {
    s.key = s.plugin + '/' + s.name;
    s.cmd = '/' + s.plugin + ':' + s.name;
    s.hay = [s.name, s.cmd, s.title, s.desc, s.oneLine, s.category, ...s.say].join(' ').toLowerCase();
    byKey[s.key] = s;
  }
  const st = { plugin: 'all', cat: '', who: '', q: '', flow: null };
  const accent = (p) => `--acc:${p.accent};--ink:${p.ink};--soft:${p.soft}`;
  const visible = () => D.plugins.filter((p) => st.plugin === 'all' || p.name === st.plugin);
  const match = (s) => {
    if (st.plugin !== 'all' && s.plugin !== st.plugin) return false;
    if (st.cat && s.category !== st.cat) return false;
    if (st.who && !s.who.includes(st.who)) return false;
    if (st.flow && !(s.plugin === st.flow.plugin && st.flow.skills.includes(s.name))) return false;
    return st.q.split(/\s+/).filter(Boolean).every((w) => s.hay.includes(w));
  };
  const chip = (group, value, label, on) => `<button type="button" class="fchip" data-${group}="${esc(value)}" aria-pressed="${on}">${esc(label)}</button>`;

  function render() {
    const vis = visible();
    $('#flows').innerHTML = vis.filter((p) => p.flow.length).map((p) => `<div class="flow" style="${accent(p)}">
      <h2>How ${esc(p.label.toLowerCase())} works</h2>
      <ol>${p.flow.map((f, i) => `<li><button type="button" class="step" data-flow="${esc(p.name)}" data-i="${i}" aria-pressed="${!!st.flow && st.flow.plugin === p.name && st.flow.i === i}" title="${esc(f.skills.join(', '))}">${esc(f.label)}</button></li>`).join('')}</ol></div>`).join('');
    const cats = [...new Set(vis.flatMap((p) => p.categories))].sort((a, b) => (a === 'Other') - (b === 'Other'));
    if (st.cat && !cats.includes(st.cat)) st.cat = '';
    $('#cats').innerHTML = chip('cat', '', 'All categories', !st.cat) + cats.map((c) => chip('cat', c, c, st.cat === c)).join('');
    const whos = [...new Set(D.skills.filter((s) => vis.some((p) => p.name === s.plugin)).flatMap((s) => s.who))].sort();
    $('#whos').innerHTML = whos.length ? chip('who', '', 'Any audience', !st.who) + whos.map((w) => chip('who', w, 'For ' + (w === 'Everyone' ? 'everyone' : w), st.who === w)).join('') : '';
    const total = D.skills.filter((s) => vis.some((p) => p.name === s.plugin)).length;
    let shown = 0;
    const html = vis.map((p) => {
      const mine = D.skills.filter((s) => s.plugin === p.name && match(s));
      shown += mine.length;
      if (!mine.length) return '';
      return `<section class="plug" style="${accent(p)}" aria-labelledby="h-${p.name}"><h2 id="h-${p.name}"><i class="dot" aria-hidden="true"></i>${esc(p.label)} <span class="n">${mine.length}</span><code class="pname">${esc(p.name)}</code></h2>` +
        p.categories.map((c) => {
          const list = mine.filter((s) => s.category === c);
          return list.length ? `<h3>${esc(c)}</h3><div class="grid">${list.map(card).join('')}</div>` : '';
        }).join('') + '</section>';
    }).join('');
    const filtered = st.cat || st.who || st.q || st.flow;
    $('#result').innerHTML = (shown === total ? `${total} skills` : `${shown} of ${total} skills`) +
      (st.flow ? ` in <b>${esc(st.flow.label)}</b>` : '') + (filtered ? ' <button type="button" class="link" id="clear">Clear filters</button>' : '');
    $('#list').innerHTML = html || `<div class="empty"><p>No skill matches${st.q ? ` <b>${esc(st.q)}</b>` : ''}.</p><p>Try fewer words, or ask in Claude Code: <q>help</q> lists everything.</p><button type="button" class="btn" id="clear2">Clear filters</button></div>`;
    for (const b of document.querySelectorAll('.seg button')) b.setAttribute('aria-pressed', b.dataset.plugin === st.plugin);
  }
  function card(s) {
    return `<a class="card" href="#${esc(s.key)}" data-k="${esc(s.key)}">
      <span class="card-top"><code class="cmd">${esc(s.cmd)}</code>${s.who.map((w) => `<span class="who">${esc(w)}</span>`).join('')}</span>
      <span class="card-title">${esc(s.title)}</span>
      <span class="card-what">${esc(s.oneLine)}</span>
      ${s.say[0] ? `<span class="card-say">${esc(s.say[0])}</span>` : ''}</a>`;
  }

  // --- drawer ---
  const drawer = $('#drawer'), scrim = $('#scrim'), bg = ['#top', '#main', '#improve'].map((s) => $(s));
  let openKey = null;
  const copyBtn = (text, label) => `<button type="button" class="copy" data-copy="${esc(text)}" aria-label="Copy ${esc(label || text)}">Copy</button>`;
  const sec = (title, body, cls = '') => body ? `<section class="d-sec ${cls}"><h3>${title}</h3>${body}</section>` : '';
  function openSkill(key) {
    const s = byKey[key];
    if (!s) return closeDrawer();
    const p = P[s.plugin];
    drawer.setAttribute('style', accent(p));
    drawer.innerHTML = `<div class="d-head">
        <div class="d-meta"><span class="ptag"><i class="dot" aria-hidden="true"></i>${esc(p.label)}</span><span class="muted">${esc(s.category)}</span>${s.who.map((w) => `<span class="who">${esc(w)}</span>`).join('')}</div>
        <button type="button" class="x" id="d-close" aria-label="Close">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
        <h2 id="d-title" tabindex="-1">${esc(s.title)}</h2>
        <div class="d-cmd"><code>${esc(s.cmd)}${s.hint ? ` <span class="hint">${esc(s.hint)}</span>` : ''}</code>${copyBtn(s.cmd)}</div>
      </div>
      <div class="d-body">
        ${s.guide ? '' : `<p class="note">No guide yet for this skill. This is its description from SKILL.md.</p><p>${esc(s.desc)}</p>`}
        ${sec('What it does', s.what)}
        ${sec('Use it when', s.when)}
        ${sec('Say', s.say.length ? `<ul class="says">${s.say.map((x) => `<li><q>${esc(x)}</q>${copyBtn(x)}</li>`).join('')}</ul>` : '')}
        ${sec('What you get', s.get)}
        ${sec('Example', s.example, 'ex')}
        ${sec('Steps', s.steps.length ? `<ol class="stepper">${s.steps.map((x) => `<li>${x}</li>`).join('')}</ol>` : '')}
        ${sec('Good to know', s.notes)}
        ${s.hint ? sec('Arguments', `<p><code>${esc(s.hint)}</code> after the command, or just say it in words.</p>`) : ''}
        <p class="src"><a href="https://github.com/${D.repo}/blob/main/plugins/${esc(s.plugin)}/skills/${esc(s.name)}/SKILL.md" target="_blank" rel="noopener">View source on GitHub</a></p>
      </div>`;
    const was = openKey;
    openKey = key;
    drawer.hidden = scrim.hidden = false;
    drawer.scrollTop = 0;
    document.body.classList.add('locked');
    bg.forEach((el) => (el.inert = true));
    if (!was) drawer.classList.add('in');
    $('#d-title', drawer).focus({ preventScroll: true });
    document.title = s.title + ' · Nawy Plugins';
  }
  function closeDrawer() {
    if (!openKey) return;
    const key = openKey;
    openKey = null;
    drawer.hidden = scrim.hidden = true;
    drawer.classList.remove('in');
    document.body.classList.remove('locked');
    bg.forEach((el) => (el.inert = false));
    document.title = 'Nawy Plugins';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    const c = document.querySelector(`.card[data-k="${CSS.escape(key)}"]`);
    if (c) c.focus();
  }
  const route = () => {
    const key = decodeURIComponent(location.hash.slice(1));
    if (byKey[key]) openSkill(key);
    else closeDrawer();
  };

  // --- copy ---
  const live = $('#live');
  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = Object.assign(document.createElement('textarea'), { value: text });
      t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
    }
    btn.textContent = 'Copied';
    btn.classList.add('done');
    live.textContent = 'Copied ' + text;
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1400);
  }

  // --- events ---
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.dataset.copy != null) return copy(t.dataset.copy, t);
    if (t.id === 'd-close') return closeDrawer();
    if (t.id === 'clear' || t.id === 'clear2') { Object.assign(st, { cat: '', who: '', q: '', flow: null }); $('#q').value = ''; return render(); }
    if (t.closest('.seg')) { st.plugin = t.dataset.plugin; st.flow = null; return render(); }
    if (t.dataset.cat != null) { st.cat = t.dataset.cat; return render(); }
    if (t.dataset.who != null) { st.who = t.dataset.who; return render(); }
    if (t.dataset.flow) {
      const p = P[t.dataset.flow], i = +t.dataset.i, on = st.flow && st.flow.plugin === p.name && st.flow.i === i;
      st.flow = on ? null : { plugin: p.name, i, label: p.flow[i].label, skills: p.flow[i].skills };
      if (!on) st.cat = '';
      render();
      if (!on) $('#catalogue').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      const again = document.querySelector(`.step[data-flow="${p.name}"][data-i="${i}"]`);
      if (again) again.focus({ preventScroll: true });
    }
  });
  scrim.addEventListener('click', closeDrawer);
  $('#q').addEventListener('input', (e) => { st.q = e.target.value.trim().toLowerCase(); render(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openKey) { e.preventDefault(); closeDrawer(); }
    else if (e.key === '/' && !openKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); }
  });
  window.addEventListener('hashchange', route);
  render();
  route();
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
:root{--navy:#1E4164;--blue:#015C9A;--orange:#FF7043;--teal:#7DCBC1;--cyan:#00BDCF;--teal-ink:#2F8F84;
--muted:#5B6573;--line:#E6E6E6;--line-2:#D3D8DE;--soft:#F5F7FA;--blue-soft:#E8F0F7;
--shadow:0 0 4px rgba(0,0,0,.04),0 8px 16px rgba(0,0,0,.08);--r-card:12px;--r-ctl:8px;
--font:Poppins,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
--acc:var(--navy);--ink:var(--navy);--z-head:20;--z-scrim:30;--z-drawer:40}
*,*::before,*::after{box-sizing:border-box}
html{scroll-padding-top:120px}
body{margin:0;background:#fff;color:var(--navy);font:400 14px/1.5 var(--font);-webkit-font-smoothing:antialiased;overflow-x:hidden}
body.locked{overflow:hidden}
a{color:var(--blue)}
:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
h1,h2,h3{margin:0;font-weight:600;line-height:1.25;text-wrap:balance}
p{margin:0}
code,kbd{font-family:var(--mono);font-size:.86em}
q{quotes:"\\201C" "\\201D"}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.skip{position:absolute;left:8px;top:-40px;z-index:50;padding:6px 10px;background:var(--navy);color:#fff;border-radius:var(--r-ctl)}
.skip:focus{top:8px}
.muted{color:var(--muted);font-weight:400}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--acc);flex:none}
.chip{display:inline-flex;align-items:center;height:22px;padding:0 8px;border:1px solid var(--line);border-radius:999px;font-size:12px;color:var(--muted);white-space:nowrap}

/* header */
.top{position:sticky;top:0;z-index:var(--z-head);background:#fff;border-bottom:1px solid var(--line)}
.top-in{max-width:1280px;margin:0 auto;display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 24px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:10px;color:var(--navy);text-decoration:none;border-radius:var(--r-ctl)}
.logo{height:20px;width:auto;display:block}
.brand-sep{width:1px;height:20px;background:var(--line-2)}
.brand h1{font-size:16px;font-weight:600}
.tools{margin-left:auto;display:flex;align-items:center;gap:10px;flex:1 1 auto;justify-content:flex-end;min-width:0}
.search{position:relative;display:flex;align-items:center;flex:0 1 340px;min-width:0}
.search svg{position:absolute;left:10px;width:16px;height:16px;color:var(--muted);pointer-events:none}
.search input{width:100%;height:34px;padding:0 30px 0 32px;border:1px solid var(--line-2);border-radius:var(--r-ctl);font:inherit;font-size:13px;color:var(--navy);background:#fff}
.search input::placeholder{color:var(--muted)}
.search input:focus{outline:2px solid var(--blue);outline-offset:-1px;border-color:var(--blue)}
.search kbd{position:absolute;right:8px;padding:0 5px;border:1px solid var(--line-2);border-radius:4px;color:var(--muted);font-size:11px;line-height:16px}
.seg{display:flex;padding:2px;background:var(--soft);border:1px solid var(--line);border-radius:var(--r-ctl);flex:none}
.seg button{display:flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:0;border-radius:6px;background:none;font:500 13px var(--font);color:var(--muted);cursor:pointer;white-space:nowrap}
.seg button:hover{color:var(--navy)}
.seg button[aria-pressed=true]{background:#fff;color:var(--ink,var(--navy));box-shadow:0 1px 2px rgba(30,65,100,.16)}
.seg .short{display:none}

main,.foot{max-width:1280px;margin:0 auto;padding:0 24px}

/* hero */
.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(430px,1.2fr) minmax(340px,.95fr);gap:16px;padding:20px 0 16px;align-items:start}
.hero h2{font-size:20px;margin-bottom:6px}
.hero-intro p{color:var(--muted);max-width:52ch}
.counts{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0;padding:0;list-style:none}
.counts li{display:flex;align-items:baseline;gap:6px;padding:4px 10px;border-radius:999px;background:var(--soft);color:var(--ink);font-size:13px}
.counts b{font-size:15px}
.panel{padding:12px 14px;border:1px solid var(--line);border-radius:var(--r-card);background:var(--soft)}
.panel h3{font-size:13px;margin-bottom:8px}
.cmds{margin:0;padding:0;list-style:none;counter-reset:c;display:grid;gap:6px}
.cmdline{display:flex;align-items:center;gap:8px;counter-increment:c;min-width:0}
.cmdline::before{content:counter(c);flex:none;display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#fff;border:1px solid var(--line-2);font-size:11px;color:var(--muted)}
.cmdline code{flex:1;min-width:0;padding:5px 8px;background:#fff;border:1px solid var(--line);border-radius:6px;font-size:12px;overflow-wrap:anywhere}
.then{margin-top:8px;font-size:13px}
.then q{font-weight:600}
.copy{flex:none;height:26px;padding:0 9px;border:1px solid var(--line-2);border-radius:6px;background:#fff;font:500 12px var(--font);color:var(--blue);cursor:pointer}
.copy:hover{border-color:var(--blue)}
.copy.done{color:#15803D;border-color:#15803D}

/* flows */
.flows{display:grid;gap:8px;padding:4px 0 16px}
.flow{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.flow h2{font-size:13px;font-weight:600;color:var(--ink);min-width:150px}
.flow ol{display:flex;flex-wrap:wrap;gap:4px 0;margin:0;padding:0;list-style:none}
.flow li{display:flex;align-items:center}
.flow li+li::before{content:"";width:14px;height:1px;background:var(--line-2);margin:0 2px}
.step{height:28px;padding:0 11px;border:1px solid var(--line-2);border-radius:999px;background:#fff;font:500 13px var(--font);color:var(--navy);cursor:pointer;transition:background .15s,border-color .15s,color .15s}
.step:hover{border-color:var(--acc);color:var(--ink)}
.step[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:#fff}

/* filters + catalogue */
.catalogue{border-top:1px solid var(--line);padding-top:14px}
.filters{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-bottom:6px}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.fchip{height:26px;padding:0 10px;border:1px solid var(--line);border-radius:999px;background:#fff;font:400 12.5px var(--font);color:var(--navy);cursor:pointer}
.fchip:hover{border-color:var(--line-2);background:var(--soft)}
.fchip[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}
.result{margin-left:auto;font-size:12.5px;color:var(--muted)}
.result b{color:var(--navy)}
.link{border:0;background:none;padding:0 0 0 6px;font:inherit;color:var(--blue);text-decoration:underline;cursor:pointer}
.plug{padding-top:10px}
.plug>h2{display:flex;align-items:center;gap:8px;font-size:17px;padding:10px 0 2px;color:var(--navy)}
.plug>h2 .n{font-size:12px;font-weight:500;color:var(--ink);background:var(--soft);padding:1px 8px;border-radius:999px}
.pname{font-size:12px;color:var(--muted);font-weight:400}
.plug h3{font-size:12.5px;font-weight:600;color:var(--muted);margin:14px 0 6px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}
.card{display:flex;flex-direction:column;gap:3px;padding:10px 12px;border:1px solid var(--line);border-radius:var(--r-card);background:#fff;color:var(--navy);text-decoration:none;transition:border-color .15s,box-shadow .15s}
.card:hover{border-color:var(--acc);box-shadow:var(--shadow)}
.card-top{display:flex;align-items:center;gap:6px;min-width:0}
.cmd{font-size:12px;color:var(--ink);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;margin-right:auto}
.who{flex:none;font-size:11px;line-height:18px;padding:0 6px;border-radius:999px;background:var(--soft);color:var(--muted)}
.card-title{font-weight:600;font-size:14px}
.card-what{font-size:13px;color:var(--muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card-say{margin-top:3px;font-size:12.5px;color:var(--navy);font-style:italic;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.card-say::before{content:"\\201C"}.card-say::after{content:"\\201D"}
.empty{padding:28px;border:1px dashed var(--line-2);border-radius:var(--r-card);text-align:center;color:var(--muted);display:grid;gap:6px;justify-items:center;margin-top:10px}
.btn{height:30px;padding:0 12px;border:1px solid var(--navy);border-radius:var(--r-ctl);background:var(--navy);color:#fff;font:500 13px var(--font);cursor:pointer;margin-top:4px}

/* rules, built on, footer */
.rules,.built{margin-top:28px}
.rules h2,.built h2,.foot h2{font-size:15px;margin-bottom:8px}
.rules ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0;padding:0;list-style:none}
.rules li{padding:10px 12px;border-radius:var(--r-card);background:var(--soft);font-size:13px;color:var(--muted)}
.rules b{display:block;color:var(--navy);font-weight:600}
.built table{width:100%;border-collapse:collapse;font-size:13px}
.built th,.built td{text-align:left;padding:7px 10px;border-bottom:1px solid var(--line);vertical-align:top}
.built thead th{font-size:12px;font-weight:500;color:var(--muted);background:var(--soft)}
.built tbody th{font-weight:600;white-space:nowrap}
.built td{color:var(--muted)}
.foot{margin-top:28px;padding-top:18px;padding-bottom:28px;border-top:1px solid var(--line)}
.ways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;font-size:13px;color:var(--muted)}
.ways h3{font-size:13px;color:var(--navy);margin-bottom:4px}
.ways ol{margin:0;padding-left:18px}
.ways p+p{margin-top:6px}
.ways q{color:var(--navy);font-weight:500}

/* drawer */
.scrim{position:fixed;inset:0;z-index:var(--z-scrim);background:rgba(30,65,100,.28)}
.drawer{position:fixed;top:0;right:0;bottom:0;z-index:var(--z-drawer);width:min(600px,100vw);overflow-y:auto;background:#fff;box-shadow:-8px 0 24px rgba(30,65,100,.16);overscroll-behavior:contain}
.drawer.in{animation:slide .22s cubic-bezier(.22,1,.36,1)}
@keyframes slide{from{transform:translateX(24px);opacity:.4}}
.d-head{position:sticky;top:0;z-index:1;display:grid;grid-template-columns:1fr auto;gap:6px 8px;padding:14px 20px 12px;background:#fff;border-bottom:1px solid var(--line)}
.d-meta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px}
.ptag{display:inline-flex;align-items:center;gap:6px;font-weight:600;color:var(--ink)}
.x{grid-row:1/3;grid-column:2;width:32px;height:32px;display:grid;place-items:center;border:0;border-radius:var(--r-ctl);background:none;color:var(--navy);cursor:pointer}
.x:hover{background:var(--soft)}
.x svg{width:18px;height:18px}
#d-title{font-size:19px;outline:none}
.d-cmd{grid-column:1/3;display:flex;align-items:center;gap:8px;min-width:0}
.d-cmd code{flex:1;min-width:0;padding:5px 8px;background:var(--soft);border-radius:6px;color:var(--ink);font-weight:500;overflow-wrap:anywhere}
.d-cmd .hint{color:var(--muted);font-weight:400}
.d-body{padding:4px 20px 24px;font-size:13.5px}
.d-sec{padding:12px 0;border-bottom:1px solid var(--line)}
.d-sec h3{font-size:12.5px;color:var(--muted);font-weight:600;margin-bottom:6px}
.d-body p+p,.d-body p+ul,.d-body ul+p,.d-body p+pre,.d-body pre+p{margin-top:6px}
.d-body ul,.d-body ol{margin:0;padding-left:18px}
.d-body li+li{margin-top:3px}
.d-body li::marker{color:var(--muted)}
.d-body code{padding:1px 4px;background:var(--soft);border-radius:4px}
.skref{text-decoration:none}
.skref code{color:var(--blue);background:var(--blue-soft)!important}
.skref:hover code{text-decoration:underline}
.says{list-style:none;padding:0!important;display:grid;gap:6px}
.says li{display:flex;align-items:center;gap:8px;padding:6px 6px 6px 10px;border:1px solid var(--line);border-radius:var(--r-ctl);margin:0!important}
.says q{flex:1;min-width:0}
.term{margin:6px 0 0;padding:10px 12px;background:var(--navy);color:#E8F0F7;border-radius:var(--r-ctl);font:12.5px/1.55 var(--mono);white-space:pre;overflow-x:auto}
.term code{background:none!important;padding:0!important;font-size:inherit}
.stepper{list-style:none;padding:0!important;counter-reset:s;display:grid;gap:0}
.stepper li{position:relative;padding:0 0 10px 30px;counter-increment:s;margin:0!important}
.stepper li::before{content:counter(s);position:absolute;left:0;top:0;width:20px;height:20px;border-radius:50%;background:var(--acc);color:#fff;font-size:11px;font-weight:600;display:grid;place-items:center}
.stepper li:not(:last-child)::after{content:"";position:absolute;left:9.5px;top:22px;bottom:2px;width:1px;background:var(--line-2)}
.note{padding:8px 10px;margin-top:12px;border-radius:var(--r-ctl);background:#FFF6DA;color:#6B4A00;font-size:13px}
.src{padding-top:14px;font-size:13px}

@media (max-width:1180px){
  .hero{grid-template-columns:1fr 1fr}.hero-intro{grid-column:1/-1}
  .rules ul{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:680px){
  html{scroll-padding-top:150px}
  .top-in{padding:8px 14px;gap:8px}
  .tools{flex-basis:100%;margin-left:0}
  .search{flex:1 1 auto}.search kbd{display:none}
  .seg .long{display:none}.seg .short{display:inline}.seg button{padding:0 8px}
  main,.foot{padding:0 14px}
  .hero,.ways,.rules ul{grid-template-columns:minmax(0,1fr)}
  .result{margin-left:0;flex-basis:100%}
  .flow h2{min-width:0;flex-basis:100%}
  .built thead{display:none}
  .built tr{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;padding:8px 0;border-bottom:1px solid var(--line)}
  .built th,.built td{padding:0;border:0}
  .built td:nth-child(n+3){grid-column:1/-1}
  .d-head{padding:12px 14px 10px}.d-body{padding:4px 14px 24px}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
`;

main();
