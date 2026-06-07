/* Browser copy of the monologue renderer (mirrors build-presenter.cjs) so the
   console can re-render edited text with the same anchors + transitions.
   Exposes window.renderMono(rawText, openCount, closeCount) -> HTML string. */
(function () {
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var rx = function (a) { return a.map(function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).sort(function (x, y) { return y.length - x.length; }).join('|'); };

  var SVC = ['Benchmark Studio', 'Smart Import', 'smart import', 'Command Generation', 'command generation', 'command gen', 'commandgen',
    'Forge Copilot', 'Forge Discovery', 'Forge Connect', 'Forge Trail', 'force trail', 'Forge Lens', 'Forge Sentinel', 'Forge Insights',
    'Forge Resolve', 'Forge Sustainer', 'Forge Gatekeeper', 'Forge CLI', 'Mission Control', 'Report Studio', 'Quality System',
    'Scan Engine', 'AuditForge', 'Audit Forge', 'audit forge', 'Copilot', 'Sustainer', 'Gatekeeper', 'Sentinel', 'Discovery'];
  var TECH = ['ISO 27001', 'Active Directory', 'Framer Motion', 'FramerMotion', 'Nessus', 'Qualys', 'Nipper', 'OpenVAS', 'STIG', 'NIST', 'CIS', 'ISO',
    'SSH', 'WinRM', 'openssh', 'Netmiko', 'NetMeCo', 'WinRAM', 'Docker', 'SQLite', 'PostgreSQL', 'Postgres', 'Alembic', 'React', 'Tailwind',
    'FastAPI', 'Jinja2', 'Ollama', 'Anthropic', 'OpenAI', 'Google', 'Slack', 'SMTP', 'Playwright', 'Puppeteer', 'Microsoft', 'nmap', 'GitHub',
    'WebSocket', 'PDFs', 'PDF', 'CSVs', 'CSV', 'HTMLs', 'HTML', 'JSON', 'XML', 'MAC', 'ARP', 'IRP', 'GPO', 'CMD', 'API', 'KPIs', 'MCP'];
  var NUMW = ['fourteen-character', 'six-character', 'sixty-second', 'forty-seven', 'three-tier', 'fourteen', 'thirteen', 'nineteen', 'eighteen',
    'seventeen', 'sixteen', 'fifteen', 'twelve', 'eleven', 'sixty', 'fifty', 'forty', 'thirty', 'twenty', 'ten', 'nine', 'eight', 'seven', 'six',
    'five', 'four', 'three', 'two', 'hundred', 'thousand', 'billion'];
  var KEY = ['workstation', 'database', 'firewall', 'server', 'password', 'permission', 'setting', 'standard', 'secure',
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
  var STOP = {}; ('the a an and or of to in on for with that this it is are was were be been being as at by from but not only also so if when ' +
    'which who what how they them their its our your you we he she his her him into onto over under about than then there here all any some every ' +
    'each can could would should will shall may might must do does did done has have had having more most less much many very just even still while ' +
    'because before after once up out off down no yes one two three four five six seven eight nine ten first second third last next now new old same ' +
    'other another such own both either between through during without within upon across around per via itself themselves get gets got make makes made ' +
    'let lets need needs want use uses used using go come give take put see show say said thing things way ways part lot kind sort where whether actual ' +
    'single ever never always real really able like').split(' ').forEach(function (w) { STOP[w] = 1; });

  var svcRe = new RegExp('\\b(' + rx(SVC) + ')\\b', 'g');
  var techRe = new RegExp('\\b(' + rx(TECH) + ')\\b', 'gi');
  var numwRe = new RegExp('\\b(' + rx(NUMW) + ')\\b', 'gi');
  var keyRe = new RegExp('\\b((?:' + rx(KEY) + ')s?)\\b', 'gi');

  function applyKey(html) {
    var n = 0;
    return html.replace(/(<span[^>]*>[\s\S]*?<\/span>)|([^<]+)/g, function (m, span, text) {
      return span ? span : text.replace(keyRe, function (w) { return (n++ < 2 ? '<span class="key">' + w + '</span>' : w); });
    });
  }
  function colorize(plain) {
    var s = esc(plain);
    s = s.replace(svcRe, '<span class="svc">$1</span>');
    s = s.replace(techRe, '<span class="tech">$1</span>');
    s = s.replace(/\b\d[\d,]*%?/g, function (m) { return '<span class="num">' + m + '</span>'; });
    s = s.replace(numwRe, '<span class="num">$1</span>');
    return applyKey(s);
  }
  function ensureAnchor(html, plain) {
    if (html.indexOf('<span') !== -1) return html;
    var best = '';
    plain.split(/\s+/).forEach(function (r) {
      var w = r.replace(/^[^A-Za-z]+|[^A-Za-z'-]+$/g, '');
      if (w.length > 3 && !STOP[w.toLowerCase()] && w.length > best.length) best = w;
    });
    if (!best) return html;
    var e = esc(best).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return html.replace(new RegExp('\\b' + e + '\\b'), '<span class="key">' + esc(best) + '</span>');
  }
  function splitSentences(p) { return p.split(/(?<=[.?!])\s+/).filter(function (x) { return x.length; }); }
  function softBreaks(h) { return h.replace(/ — /g, ' <br>— ').replace(/; /g, '; <br>').replace(/: /g, ': <br>'); }
  function renderSentence(s, first) { var h = ensureAnchor(colorize(s), s); if (s.length > 95) h = softBreaks(h); return '<div class="sent' + (first ? ' first' : '') + '">' + h + '</div>'; }
  function renderInline(s) { var h = ensureAnchor(colorize(s), s); if (s.length > 95) h = softBreaks(h); return h; }
  function transBlock(sents) { return '<div class="transition">' + sents.map(function (s) { return '<div class="tline">' + renderInline(s) + '</div>'; }).join('') + '</div>'; }
  function renderParaBlock(text, pf0, pb0, firstOverall) {
    var sents = splitSentences(text), n = sents.length;
    var pf = Math.min(pf0, n), pb = Math.min(pb0, n - pf);
    var front = sents.slice(0, pf), back = pb > 0 ? sents.slice(n - pb) : [], body = sents.slice(pf, n - pb);
    var out = '';
    if (front.length) out += transBlock(front);
    if (body.length) { out += '<div class="para">'; body.forEach(function (s, i) { out += renderSentence(s, firstOverall && i === 0); }); out += '</div>'; }
    if (back.length) out += transBlock(back);
    return out;
  }
  function renderBody(body, o, c) {
    var firstProse = -1, lastProse = -1, i;
    for (i = 0; i < body.length; i++) {
      var t = body[i].trim();
      if (!t || /^\[.*\]$/.test(t) || /^([-*]|\d+\.)\s+/.test(t)) continue;
      if (firstProse < 0) firstProse = i; lastProse = i;
    }
    var html = '', firstDone = false;
    for (i = 0; i < body.length; i++) {
      var tt = body[i].trim();
      if (!tt) continue;
      if (/^\[.*\]$/.test(tt)) { html += '<div class="direction">' + colorize(tt) + '</div>'; continue; }
      var li = tt.match(/^([-*]|\d+\.)\s+(.*)$/);
      if (li) {
        var inner = splitSentences(li[2]).map(function (s) { var h = ensureAnchor(colorize(s), s); if (s.length > 95) h = softBreaks(h); return h; }).join('<br>');
        html += '<div class="li"><span class="mark">' + esc(li[1]) + '</span> ' + inner + '</div>';
        continue;
      }
      html += renderParaBlock(tt, i === firstProse ? (o || 0) : 0, i === lastProse ? (c || 0) : 0, !firstDone);
      firstDone = true;
    }
    return html;
  }

  window.renderMono = function (raw, o, c) {
    try { return renderBody(String(raw == null ? '' : raw).split('\n'), o, c) || '<p>—</p>'; }
    catch (e) { return esc(String(raw || '')).replace(/\n/g, '<br>'); }
  };
})();
