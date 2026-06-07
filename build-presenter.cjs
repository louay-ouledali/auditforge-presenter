/*
 * Builds presenter/data.js — per-slide data for the presenter console:
 *   { n, label, title, img, isDemo, video, mono(HTML) }
 * Slide order = monologue order (01..14, Demo1, 15..20, Demo2, 21..24, Demo3, 25..32),
 * mapped 1:1 onto pptx-slides/slide-00..34.png. Monologue HTML reuses the same anchor +
 * transition rendering as the memorization doc.
 */
const fs = require('fs');
const path = require('path');

const SRC = path.resolve(__dirname, 'monologue', 'AuditForge_brief_monologue.md');
const OUT = path.resolve(__dirname, 'public', 'presenter-data.js'); // served by Vite at /presenter-data.js
const raw = fs.readFileSync(SRC, 'utf8');

// ---------- parse ----------
const sections = [];
let cur = null, intro = true;
for (const line of raw.split(/\r?\n/)) {
  if (/^#\s+/.test(line)) continue;
  const h = line.match(/^##\s+(.*)$/);
  if (h) {
    intro = false;
    const head = h[1].trim();
    let m;
    if ((m = head.match(/^(\d+)\s*-\s*(.*)$/))) cur = { kind: 'num', num: m[1], title: m[2].trim(), body: [] };
    else if ((m = head.match(/^Demo\s*(\d+)\s*-\s*(.*)$/i))) cur = { kind: 'demo', num: m[1], title: m[2].trim(), body: [] };
    else cur = { kind: 'special', num: '', title: head, body: [] };
    sections.push(cur);
    continue;
  }
  if (/^---\s*$/.test(line) || intro || !cur) continue;
  cur.body.push(line);
}

// ---------- coloring (same scheme as the memorization doc) ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rx = (a) => a.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((x, y) => y.length - x.length).join('|');
const SVC = ['Benchmark Studio', 'Smart Import', 'smart import', 'Command Generation', 'command generation', 'command gen', 'commandgen',
  'Forge Copilot', 'Forge Discovery', 'Forge Connect', 'Forge Trail', 'force trail', 'Forge Lens', 'Forge Sentinel', 'Forge Insights',
  'Forge Resolve', 'Forge Sustainer', 'Forge Gatekeeper', 'Forge CLI', 'Mission Control', 'Report Studio', 'Quality System',
  'Scan Engine', 'AuditForge', 'Audit Forge', 'audit forge', 'Copilot', 'Sustainer', 'Gatekeeper', 'Sentinel', 'Discovery'];
const TECH = ['ISO 27001', 'Active Directory', 'Framer Motion', 'FramerMotion', 'Nessus', 'Qualys', 'Nipper', 'OpenVAS', 'STIG', 'NIST', 'CIS', 'ISO',
  'SSH', 'WinRM', 'openssh', 'Netmiko', 'NetMeCo', 'WinRAM', 'Docker', 'SQLite', 'PostgreSQL', 'Postgres', 'Alembic', 'React', 'Tailwind',
  'FastAPI', 'Jinja2', 'Ollama', 'Anthropic', 'OpenAI', 'Google', 'Slack', 'SMTP', 'Playwright', 'Puppeteer', 'Microsoft', 'nmap', 'GitHub',
  'WebSocket', 'PDFs', 'PDF', 'CSVs', 'CSV', 'HTMLs', 'HTML', 'JSON', 'XML', 'MAC', 'ARP', 'IRP', 'GPO', 'CMD', 'API', 'KPIs', 'MCP'];
const NUMW = ['fourteen-character', 'six-character', 'sixty-second', 'forty-seven', 'three-tier', 'fourteen', 'thirteen', 'nineteen', 'eighteen',
  'seventeen', 'sixteen', 'fifteen', 'twelve', 'eleven', 'sixty', 'fifty', 'forty', 'thirty', 'twenty', 'ten', 'nine', 'eight', 'seven', 'six',
  'five', 'four', 'three', 'two', 'hundred', 'thousand', 'billion'];
const KEY = ['workstation', 'database', 'firewall', 'server', 'password', 'permission', 'setting', 'standard', 'secure',
  'baseline', 'scoping', 'finding', 'compliant', 'remediation', 'friction', 'scanner', 'noise', 'triage', 'licensing',
  'snapshot', 'photograph', 'pulse', 'heartbeat', 'evidence', 'traceability', 'accountability', 'inventory', 'host',
  'fingerprint', 'connector', 'transport', 'verdict', 'container', 'credential', 'agent', 'portal', 'schedule', 'alarm',
  'regression', 'audience', 'executive', 'engineer', 'compliance', 'risk', 'severity', 'grade', 'theme', 'dashboard',
  'terminal', 'backbone', 'router', 'budget', 'isolation', 'umbrella', 'guardrail', 'hallucination', 'judgment',
  'sanitization', 'authentication', 'encryption', 'cascade', 'template', 'cache', 'validation', 'validator', 'self-heal',
  'confidence', 'lifecycle', 'migration', 'scalable', 'structured', 'machine-ready', 'repetitive', 'scattered', 'connected',
  'traceable', 'comparable', 'reusable', 'sealed', 'locked-down', 'air-gapped', 'inbound', 'outbound', 'offline', 'in-house',
  'accurate', 'flexible', 'continuous', 'breakthrough', 'memory', 'cost', 'rigidity', 'sweep', 'layer', 'probe', 'banner',
  'parser', 'vendor', 'false positive', 'false alarm', 'dead end', 'rule set', 'manual review', 'security', 'door', 'port'];
const STOP = new Set(('the a an and or of to in on for with that this it is are was were be been being as at by from but not only also so if when ' +
  'which who what how they them their its our your you we he she his her him into onto over under about than then there here all any some every ' +
  'each can could would should will shall may might must do does did done has have had having more most less much many very just even still while ' +
  'because before after once up out off down no yes one two three four five six seven eight nine ten first second third last next now new old same ' +
  'other another such own both either between through during without within upon across around per via itself themselves get gets got make makes made ' +
  'let lets need needs want use uses used using go come give take put see show say said thing things way ways part lot kind sort where whether actual ' +
  'single ever never always real really able like').split(' '));
const svcRe = new RegExp('\\b(' + rx(SVC) + ')\\b', 'g');
const techRe = new RegExp('\\b(' + rx(TECH) + ')\\b', 'gi');
const numwRe = new RegExp('\\b(' + rx(NUMW) + ')\\b', 'gi');
const keyRe = new RegExp('\\b((?:' + rx(KEY) + ')s?)\\b', 'gi');

function applyKey(html) {
  let n = 0;
  return html.replace(/(<span[^>]*>[\s\S]*?<\/span>)|([^<]+)/g, (m, span, text) =>
    span ? span : text.replace(keyRe, (w) => (n++ < 2 ? `<span class="key">${w}</span>` : w)));
}
function colorize(plain) {
  let s = esc(plain);
  s = s.replace(svcRe, '<span class="svc">$1</span>');
  s = s.replace(techRe, '<span class="tech">$1</span>');
  s = s.replace(/\b\d[\d,]*%?/g, (m) => `<span class="num">${m}</span>`);
  s = s.replace(numwRe, '<span class="num">$1</span>');
  return applyKey(s);
}
function ensureAnchor(html, plain) {
  if (html.includes('<span')) return html;
  let best = '';
  for (const r of plain.split(/\s+/)) {
    const w = r.replace(/^[^A-Za-z]+|[^A-Za-z'-]+$/g, '');
    if (w.length > 3 && !STOP.has(w.toLowerCase()) && w.length > best.length) best = w;
  }
  if (!best) return html;
  const e = esc(best).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return html.replace(new RegExp('\\b' + e + '\\b'), `<span class="key">${esc(best)}</span>`);
}
const splitSentences = (p) => p.split(/(?<=[.?!])\s+/).filter((x) => x.length);
const softBreaks = (h) => h.replace(/ — /g, ' <br>— ').replace(/; /g, '; <br>').replace(/: /g, ': <br>');
function renderSentence(s, first) {
  let h = ensureAnchor(colorize(s), s);
  if (s.length > 95) h = softBreaks(h);
  return `<div class="sent${first ? ' first' : ''}">${h}</div>`;
}
function renderInline(s) {
  let h = ensureAnchor(colorize(s), s);
  if (s.length > 95) h = softBreaks(h);
  return h;
}
const transBlock = (sents) => `<div class="transition">${sents.map((s) => `<div class="tline">${renderInline(s)}</div>`).join('')}</div>`;
function renderParaBlock(text, pf0, pb0, firstOverall) {
  const sents = splitSentences(text), n = sents.length;
  const pf = Math.min(pf0, n), pb = Math.min(pb0, n - pf);
  const front = sents.slice(0, pf), back = pb > 0 ? sents.slice(n - pb) : [], body = sents.slice(pf, n - pb);
  let out = '';
  if (front.length) out += transBlock(front);
  if (body.length) { out += '<div class="para">'; body.forEach((s, i) => { out += renderSentence(s, firstOverall && i === 0); }); out += '</div>'; }
  if (back.length) out += transBlock(back);
  return out;
}
const TRANS = {
  3: [1, 1], 4: [1, 3], 5: [0, 1], 6: [0, 1], 7: [0, 1], 8: [0, 1], 9: [0, 1],
  10: [0, 1], 11: [0, 0], 12: [0, 0], 13: [0, 0], 14: [0, 1], 15: [0, 1], 16: [0, 1], 17: [0, 1], 18: [0, 1],
  19: [0, 0], 20: [0, 0], 21: [0, 1], 22: [0, 1], 23: [0, 0], 24: [0, 0], 25: [0, 0],
  26: [0, 0], 27: [0, 0], 28: [0, 0], 29: [0, 0], 30: [0, 0], 31: [0, 0], 32: [0, 0],
};
function renderBody(body, o, c) {
  let firstProse = -1, lastProse = -1;
  for (let i = 0; i < body.length; i++) {
    const t = body[i].trim();
    if (!t || /^\[.*\]$/.test(t) || /^([-*]|\d+\.)\s+/.test(t)) continue;
    if (firstProse < 0) firstProse = i;
    lastProse = i;
  }
  let html = '', firstDone = false;
  for (let i = 0; i < body.length; i++) {
    const t = body[i].trim();
    if (!t) continue;
    if (/^\[.*\]$/.test(t)) { html += `<div class="direction">${colorize(t)}</div>`; continue; }
    const li = t.match(/^([-*]|\d+\.)\s+(.*)$/);
    if (li) {
      const inner = splitSentences(li[2]).map((s) => { let h = ensureAnchor(colorize(s), s); if (s.length > 95) h = softBreaks(h); return h; }).join('<br>');
      html += `<div class="li"><span class="mark">${esc(li[1])}</span> ${inner}</div>`;
      continue;
    }
    html += renderParaBlock(t, i === firstProse ? o : 0, i === lastProse ? c : 0, !firstDone);
    firstDone = true;
  }
  return html;
}

// ---------- assemble slides ----------
const VIDEO = { 'Benchmark Studio': 'Benchmark Studio.mp4', 'Mission Control': 'Mission Control.mp4', 'Report Studio': 'Report Studio.mp4' };
const deck = sections.filter((s) => s.kind !== 'special');

void VIDEO; // videos are owned by the React deck now
const slides = deck.map((s, i) => {
  const tc = (s.kind === 'num' && TRANS[parseInt(s.num, 10)]) || [0, 0];
  const isDemo = s.kind === 'demo';
  return {
    n: i + 1,
    label: isDemo ? `Demo ${s.num} — ${s.title}` : `${s.num} · ${s.title}`,
    title: s.title,
    badge: isDemo ? `▶${s.num}` : s.num,
    isDemo,
    o: tc[0], c: tc[1],
    raw: s.body.join('\n'),                 // editable source (re-rendered client-side)
    mono: renderBody(s.body, tc[0], tc[1]) || '<p class="dim">—</p>',
  };
});

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, 'window.PRESENTER_DATA = ' + JSON.stringify({ slides, total: slides.length }, null, 0) + ';\n', 'utf8');
console.log(`wrote ${OUT} — ${slides.length} slides (${slides.filter((x) => x.isDemo).length} demos).`);
