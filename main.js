/* GlobalMBA Program — shared script: language switch (EN / 中文) */
(function () {
  'use strict';

  var LANG_KEY = 'scu-gmba-lang';

  // Text shared by every page (header + footer)
  var SHARED = {
    en: {
      navHome: 'Home', navBefore: 'Before You Come', navArrival: 'Arrival',
      navDaily: 'Daily Life', navMap: 'Map', navHelp: 'Help',
      langLabel: 'Language', mainNav: 'Main',
      disc: 'This website is for reference only. Please refer to the respective official websites for the latest information.',
      upd: 'Last updated:', lastUpd: 'December 15, 2026',
      comingSoon: 'Content coming soon.'
    },
    zh: {
      navHome: '首頁', navBefore: '行前準備', navArrival: '抵達台灣',
      navDaily: '日常生活', navMap: '地圖', navHelp: 'Help',
      langLabel: '語言', mainNav: '主選單',
      disc: '本網站僅供參考，最新資訊請以各官方網站公告為準。',
      upd: '最後更新：', lastUpd: '2026/12/15',
      comingSoon: '內容即將推出。'
    }
  };

  window.GMBA_SHARED = SHARED;

  function readLang() {
    try {
      var v = window.localStorage.getItem(LANG_KEY);
      return v === 'zh' ? 'zh' : 'en';
    } catch (e) { return 'en'; }
  }

  function saveLang(l) {
    try { window.localStorage.setItem(LANG_KEY, l); } catch (e) {}
  }

  function dict(lang) {
    var page = (window.PAGE_I18N && window.PAGE_I18N[lang]) || {};
    var out = {}, k;
    for (k in SHARED[lang]) out[k] = SHARED[lang][k];
    for (k in page) out[k] = page[k];
    return out;
  }

  function apply(lang) {
    var t = dict(lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n-html')];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
    if (t.pageTitle) document.title = t.pageTitle;
    var lu = document.getElementById('last-updated');
    if (lu) lu.textContent = t.lastUpd;

    document.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    window.GMBA.lang = lang;
    window.GMBA.t = t;
    document.dispatchEvent(new CustomEvent('gmba:langchange', { detail: { lang: lang, t: t } }));
  }

  window.GMBA = {
    lang: 'en',
    t: {},
    setLang: function (l) { l = l === 'zh' ? 'zh' : 'en'; saveLang(l); apply(l); }
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { window.GMBA.setLang(b.getAttribute('data-lang')); });
    });
    apply(readLang());
  });
})();

/* GlobalMBA Program — site search (text + voice) */
(function () {
  'use strict';

  var PAGES = [
    { href: 'index.html', key: 'navHome', js: 'home.js' },
    { href: 'before.html', key: 'navBefore' },
    { href: 'arrival.html', key: 'navArrival' },
    { href: 'daily-life.html', key: 'navDaily' },
    { href: 'map.html', key: 'navMap' },
    { href: 'help.html', key: 'navHelp' }
  ];
  var SCU_SEARCH = 'https://www.google.com/search?q=';
  var SCU_SITES = ' site:www-en.scu.edu.tw OR site:web-en.scu.edu.tw';

  var UI = {
    en: {
      open: 'Search', title: 'Search this website', close: 'Close search',
      ph: 'Ask a question, e.g. How do I call an ambulance?',
      mic: 'Search by voice', micStop: 'Stop listening', listening: 'Listening… speak now.',
      noMic: 'Voice search is not supported in this browser. Please try Chrome, Edge or Safari.',
      micDenied: 'Please allow microphone access to use voice search.',
      micErr: 'Sorry, we could not hear you. Please try again.', ret: 'Back to search results',
      loading: 'Loading…', tryT: 'Try:', tries: ['ambulance', 'EasyCard', 'office hours', 'typhoon', 'SIM card'],
      found: function (n) { return n + (n === 1 ? ' result' : ' results') + ' on this website'; },
      none: 'We could not find this on the GlobalMBA website.',
      scuBtn: 'Search the Soochow University English website',
      scuMore: 'Not what you need? Visit the Soochow University English website',
      scuNote: 'Opens Google results from the Soochow University English website in a new tab.'
    },
    zh: {
      open: '搜尋', title: '搜尋本網站', close: '關閉搜尋',
      ph: '輸入問題，例如：怎麼叫救護車？',
      mic: '語音搜尋', micStop: '停止收音', listening: '正在聆聽，請說話…',
      noMic: '這個瀏覽器不支援語音搜尋，請改用 Chrome、Edge 或 Safari。',
      micDenied: '請允許使用麥克風，才能使用語音搜尋。',
      micErr: '抱歉，沒有聽清楚，請再試一次。', ret: '返回搜尋結果',
      loading: '載入中…', tryT: '試試看：', tries: ['救護車', '悠遊卡', '辦公時間', '颱風', 'SIM 卡'],
      found: function (n) { return '在本網站找到 ' + n + ' 筆結果'; },
      none: '在 GlobalMBA 網站上找不到相關內容。',
      scuBtn: '到東吳大學英文網站搜尋',
      scuMore: '沒有找到需要的資訊？前往東吳大學官網',
      scuNote: '會在新分頁開啟 Google，顯示東吳大學英文網站的搜尋結果。'
    }
  };

  var STOP_EN = ' a an the is are am was were be do does did how what where when which who whom why can could should would will shall may might i me my we our you your it its to of in on at for from by with and or if there this that these those about need get go have has had any some much many please tell know want call ';
  var STOP_ZH = ['請問', '如何', '怎麼', '怎樣', '哪裡', '哪邊', '什麼', '甚麼', '可以', '需要', '應該', '是否', '有沒有', '我們', '我', '你', '的', '嗎', '呢', '吧', '是', '要', '在', '有', '去', '到', '和', '與', '了', '該', '能', '會', '想'];

  var index = null, loading = null, last = '';
  var $ = function (id) { return document.getElementById(id); };

  function L() { return (window.GMBA && window.GMBA.lang === 'zh') ? 'zh' : 'en'; }
  function U() { return UI[L()]; }
  function norm(s) { return String(s || '').normalize('NFKC').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* --- pull the PAGE_I18N object literal out of a script without running the script --- */
  function extractI18n(src) {
    var at = src.indexOf('PAGE_I18N');
    if (at < 0) return null;
    var i = src.indexOf('{', at);
    if (i < 0) return null;
    var depth = 0, q = null, j;
    for (j = i; j < src.length; j++) {
      var ch = src[j];
      if (q) {
        if (ch === '\\') { j++; continue; }
        if (ch === q) q = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue; }
      if (ch === '{') depth++;
      else if (ch === '}') { depth--; if (depth === 0) break; }
    }
    try { return (new Function('return (' + src.slice(i, j + 1) + ');'))(); } catch (e) { return null; }
  }

  /* A "block" is the nearest non-inline element that owns some text. */
  var INLINE = /^(SPAN|B|STRONG|EM|I|U|A|MARK|SMALL|CODE|SUP|SUB|LABEL|ABBR|TIME|BUTTON|BR|S)$/;
  function blockOf(node, root) {
    var n = node.nodeType === 1 ? node : node.parentElement;
    while (n && n !== root && INLINE.test(n.tagName)) n = n.parentElement;
    return n;
  }
  function textOf(el) {
    var parts = [], w = el.ownerDocument.createTreeWalker(el, 4);
    while (w.nextNode()) parts.push(w.currentNode.nodeValue);
    return norm(parts.join(' ')).replace(/ ([,.:;!?，。：；！？、）)])/g, '$1').replace(/([（(]) /g, '$1');
  }
  function blocksOf(root, visibleOnly) {
    var map = new Map(), w = root.ownerDocument.createTreeWalker(root, 4);
    while (w.nextNode()) {
      var tn = w.currentNode;
      if (!tn.nodeValue.trim()) continue;
      var b = blockOf(tn, root);
      if (!b || b === root) continue;
      if (visibleOnly && !b.offsetParent) continue;
      if (!map.has(b)) map.set(b, []);
      map.get(b).push(tn.nodeValue);
    }
    var out = [];
    map.forEach(function (parts, el) {
      var t = norm(parts.join(' ')).replace(/ ([,.:;!?，。：；！？、）)])/g, '$1').replace(/([（(]) /g, '$1');
      out.push({ el: el, text: t });
    });
    return out;
  }

  function headingOf(el) {
    var n = el;
    while (n && n.nodeType === 1) {
      var p = n.previousElementSibling;
      while (p) {
        if (/^H[1-3]$/.test(p.tagName)) return p;
        var h = p.querySelector && p.querySelector('h2,h3');
        if (h && !/^H/.test(el.tagName)) { var hs = p.querySelectorAll('h2,h3'); return hs[hs.length - 1]; }
        p = p.previousElementSibling;
      }
      n = n.parentElement;
      if (n && n.querySelector) { var own = n.querySelector(':scope > h2, :scope > h3, :scope > .ch h2, :scope > .ch h3'); if (own && own !== el) return own; }
    }
    return null;
  }

  function buildPage(pg, html, extra) {
    var shared = window.GMBA_SHARED || { en: {}, zh: {} };
    var i18n = null, srcs = [];
    var doc0 = new DOMParser().parseFromString(html, 'text/html');
    doc0.querySelectorAll('script:not([src])').forEach(function (s) { srcs.push(s.textContent); });
    if (extra) srcs.push(extra);
    for (var k = 0; k < srcs.length && !i18n; k++) i18n = extractI18n(srcs[k]);
    var out = [];
    ['en', 'zh'].forEach(function (lang) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var t = {}, key;
      for (key in shared[lang]) t[key] = shared[lang][key];
      if (i18n && i18n[lang]) for (key in i18n[lang]) t[key] = i18n[lang][key];
      doc.querySelectorAll('[data-i18n]').forEach(function (el) { var v = t[el.getAttribute('data-i18n')]; if (typeof v === 'string') el.textContent = v; });
      doc.querySelectorAll('[data-i18n-html]').forEach(function (el) { var v = t[el.getAttribute('data-i18n-html')]; if (typeof v === 'string') el.innerHTML = v; });
      doc.querySelectorAll(lang === 'zh' ? '.en-only' : '.zh-only').forEach(function (el) { el.remove(); });
      doc.querySelectorAll('header, footer, nav, script, style, svg, [hidden], .lb, .sr').forEach(function (el) { el.remove(); });
      var main = doc.querySelector('main') || doc.body;
      blocksOf(main).forEach(function (bl) {
        var el = bl.el, txt = bl.text;
        if (txt.length < 2) return;
        var isH = /^H[1-4]$/.test(el.tagName);
        var h = isH ? el : headingOf(el);
        out.push({ lang: lang, page: pg, text: txt, head: h ? textOf(h) : '', isHead: isH });
      });
    });
    return out;
  }

  function loadIndex() {
    if (index) return Promise.resolve(index);
    if (loading) return loading;
    loading = Promise.all(PAGES.map(function (pg) {
      var fetchText = function (u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }); };
      return Promise.all([fetchText(pg.href), pg.js ? fetchText(pg.js) : Promise.resolve('')]).then(function (r) { return r[0] ? buildPage(pg, r[0], r[1]) : []; });
    })).then(function (lists) {
      index = [].concat.apply([], lists);
      // drop exact duplicates
      var seen = {};
      index = index.filter(function (b) { var id = b.lang + '|' + b.page.href + '|' + b.text; if (seen[id]) return false; seen[id] = 1; return true; });
      return index;
    });
    return loading;
  }

  var SYN = {
    ambulance: ['119', 'emergency'], fire: ['119'], police: ['110'], emergency: ['119', '110', 'security'],
    top: ['add money', 'adding value'], topup: ['add money', 'adding value'], recharge: ['add money', 'adding value'], reload: ['add money', 'adding value'],
    hospital: ['clinic', 'medical'], doctor: ['clinic', 'medical', 'hospital'], sick: ['clinic', 'medical', 'hospital'], ill: ['clinic', 'medical'],
    metro: ['mrt'], subway: ['mrt'], train: ['mrt'], bike: ['youbike'], bicycle: ['youbike'], cycling: ['youbike'],
    phone: ['sim', 'mobile'], internet: ['sim', 'esim', 'wi-fi', 'wifi'], wifi: ['wi-fi'], data: ['sim', 'esim'],
    money: ['cash', 'atm', 'currency'], bank: ['atm', 'account'], plug: ['outlet', 'voltage'], electricity: ['voltage', 'outlet'], power: ['voltage', 'outlet'],
    weather: ['typhoon', 'rain', 'temperature'], rain: ['typhoon', 'weather'], insurance: ['claim'], office: ['room 2126'],
    sim: ['esim'], esim: ['sim'], tuition: ['fee'],
    classroom: ['room'], room: ['classroom'], building: ['room'], campus: ['downtown', 'waishuanghsi']
  };

  function terms(q) {
    q = norm(q).toLowerCase();
    var out = [];
    var words = q.match(/[a-z0-9][a-z0-9'’\-]*/g) || [];
    var kept = words.filter(function (w) { return STOP_EN.indexOf(' ' + w + ' ') < 0 && w.length > 1; });
    if (!kept.length) kept = words;
    kept.forEach(function (w) { w = w.replace(/['’]s$/, ''); var base = w.replace(/s$/, ''); out.push({ t: w, latin: true, alt: SYN[w] || SYN[base] || [] }); });
    var runs = q.match(/[\u3400-\u9fff]+/g) || [];
    runs.forEach(function (r) {
      STOP_ZH.forEach(function (s) { r = r.split(s).join(' '); });
      r.split(' ').forEach(function (seg) {
        if (!seg) return;
        if (seg.length === 1) out.push({ t: seg });
        else for (var i = 0; i < seg.length - 1; i++) out.push({ t: seg.substr(i, 2) });
      });
    });
    var seen = {};
    return out.filter(function (x) { if (seen[x.t]) return false; seen[x.t] = 1; return true; });
  }

  function hitOne(text, w, latin) {
    if (latin) return new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(text);
    return text.indexOf(w) >= 0;
  }
  // 2 = the word itself, 1 = a related word, 0 = none
  function hit(text, term) {
    if (hitOne(text, term.t, term.latin)) return 2;
    if (term.alt) for (var i = 0; i < term.alt.length; i++) if (new RegExp('(^|[^a-z0-9])' + term.alt[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])', 'i').test(text)) return 1.5;
    return 0;
  }

  function search(q) {
    var ts = terms(q);
    if (!ts.length || !index) return [];
    var lang = L(), cjk = ts.some(function (t) { return !t.latin; });
    var need = cjk ? Math.max(1, Math.ceil(ts.length * 0.5)) : Math.max(1, Math.ceil(ts.length / 2));
    var groups = {}, total = 0;
    // rarer words count for more (e.g. "SIM" beats "card")
    var df = ts.map(function () { return 0; });
    index.forEach(function (b) {
      if (b.lang !== lang) return;
      total++;
      var low = (b.head + ' ' + b.text).toLowerCase();
      ts.forEach(function (t, k) { if (hit(low, t)) df[k]++; });
    });
    var w = df.map(function (d) { var x = 1 + Math.log((total + 1) / (d + 1)); return x * x; });
    index.forEach(function (b) {
      var low = b.text.toLowerCase(), head = b.head.toLowerCase(), n = 0, s = 0;
      ts.forEach(function (t, k) {
        var inT = hit(low, t), inH = hit(head, t);
        if (inT || inH) n++;
        s += (inT + inH * 0.6) * w[k];
      });
      if (n < need) return;
      s += n * 2;
      if (b.lang === lang) s += 0.5;
      if (b.isHead) s += 0.3;
      var g = b.page.href + '|' + (b.head || b.text) + '|' + b.lang;
      if (!groups[g] || groups[g].s < s) groups[g] = { b: b, s: s };
    });
    var arr = Object.keys(groups).map(function (k) { return groups[k]; });
    // prefer current-language blocks; map other-language hits onto their page
    arr.sort(function (a, c) { return c.s - a.s || a.b.text.length - c.b.text.length; });
    var res = [], seenPage = {};
    arr.forEach(function (x) {
      if (x.b.lang !== lang) return;
      var k = x.b.page.href + '|' + x.b.head;
      if (seenPage[k]) return;
      seenPage[k] = 1;
      res.push(x.b);
    });
    if (!res.length) {
      // query matched only the other language: show those blocks anyway
      arr.forEach(function (x) { var k = x.b.page.href + '|' + x.b.head; if (!seenPage[k]) { seenPage[k] = 1; res.push(x.b); } });
    }
    return res.slice(0, 8);
  }

  function highlight(text, ts) {
    // mark ranges on the plain text first, then escape, so markup is never matched
    var low = text.toLowerCase(), on = new Array(text.length + 1).join('0').split('');
    ts.forEach(function (t) {
      var words = [t.t].concat(t.alt || []);
      words.forEach(function (wd) {
        var from = 0, i;
        while ((i = low.indexOf(wd, from)) >= 0) {
          var okStart = !t.latin || i === 0 || !/[a-z0-9]/.test(low[i - 1]);
          var end = i + wd.length;
          if (t.latin) while (end < low.length && /[a-z0-9]/.test(low[end])) end++;
          if (okStart) for (var k = i; k < end; k++) on[k] = '1';
          from = i + wd.length;
        }
      });
    });
    var out = '', open = false;
    for (var j = 0; j < text.length; j++) {
      if (on[j] === '1' && !open) { out += '<mark class="gs-hl">'; open = true; }
      if (on[j] !== '1' && open) { out += '</mark>'; open = false; }
      out += esc(text[j]);
    }
    return out + (open ? '</mark>' : '');
  }

  function snippet(text, ts) {
    if (text.length <= 190) return text;
    var low = text.toLowerCase(), at = -1;
    ts.some(function (t) { var i = low.indexOf(t.t); if (i >= 0) { at = i; return true; } return false; });
    var start = Math.max(0, at - 60);
    var s = text.substr(start, 190);
    return (start > 0 ? '…' : '') + s + (start + 190 < text.length ? '…' : '');
  }

  function scuLink(q) { return SCU_SEARCH + encodeURIComponent(norm(q) + SCU_SITES); }

  function render() {
    var q = $('gs-q').value, u = U(), box = $('gs-res'), t = (window.GMBA && window.GMBA.t) || {};
    last = q;
    if (!norm(q)) {
      box.innerHTML = '<p class="gs-try"><span>' + u.tryT + '</span>' + u.tries.map(function (x) { return '<button type="button" class="gs-chip">' + esc(x) + '</button>'; }).join('') + '</p>';
      if ($('gs-status').textContent === u.loading) $('gs-status').textContent = '';
      return;
    }
    if (!index) { $('gs-status').textContent = u.loading; return; }
    var ts = terms(q), res = search(q);
    var scu = scuLink(q);
    if (!res.length) {
      $('gs-status').textContent = u.none;
      box.innerHTML = '<div class="gs-none"><a class="gs-scu" href="' + esc(scu) + '" target="_blank" rel="noopener">' + u.scuBtn + ' <span aria-hidden="true">↗</span></a><p class="gs-note">' + u.scuNote + '</p></div>';
      return;
    }
    $('gs-status').textContent = u.found(res.length);
    box.innerHTML = '<ul class="gs-list">' + res.map(function (b) {
      var find = b.text.slice(0, 80);
      var href = b.page.href + '#find=' + encodeURIComponent(find);
      var head = b.head && b.head !== b.text ? '<span class="gs-h">' + highlight(b.head, ts) + '</span>' : '';
      return '<li><a href="' + esc(href) + '"><span class="gs-pg">' + esc(t[b.page.key] || b.page.href) + '</span>' + head +
        '<span class="gs-tx">' + highlight(snippet(b.text, ts), ts) + '</span></a></li>';
    }).join('') + '</ul><a class="gs-more" href="' + (L() === 'zh' ? 'https://www.scu.edu.tw/' : 'https://www.scu.edu.tw/ENGLISH/') + '" target="_blank" rel="noopener">' + u.scuMore + ' <span aria-hidden="true">↗</span></a>';
  }

  /* --- voice --- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null;
  function stopVoice() { if (rec) { try { rec.stop(); } catch (e) {} } }
  function voice() {
    var u = U(), btn = $('gs-mic');
    if (!SR) { $('gs-status').textContent = u.noMic; return; }
    if (rec) { stopVoice(); return; }
    rec = new SR();
    rec.lang = L() === 'zh' ? 'zh-TW' : 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); btn.setAttribute('aria-label', u.micStop);
    $('gs-status').textContent = u.listening;
    var got = false;
    rec.onresult = function (e) {
      var s = '';
      for (var i = 0; i < e.results.length; i++) s += e.results[i][0].transcript;
      $('gs-q').value = s; got = true;
      if (e.results[e.results.length - 1].isFinal) { loadIndex().then(render); }
    };
    rec.onerror = function (e) {
      $('gs-status').textContent = (e.error === 'not-allowed' || e.error === 'service-not-allowed') ? u.micDenied : u.micErr;
    };
    rec.onend = function () {
      rec = null;
      btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('aria-label', U().mic);
      if (got) loadIndex().then(render);
      else if ($('gs-status').textContent === u.listening) $('gs-status').textContent = u.micErr;
    };
    try { rec.start(); } catch (e) { rec = null; $('gs-status').textContent = u.micErr; }
  }

  /* --- open / close --- */
  var opener = null;
  function open() {
    opener = document.activeElement;
    $('gs').hidden = false;
    document.documentElement.classList.add('gs-lock');
    $('gs-q').focus();
    render();
    loadIndex().then(function () { if ($('gs').hidden === false) render(); });
  }
  function close() {
    stopVoice();
    $('gs').hidden = true;
    document.documentElement.classList.remove('gs-lock');
    if (opener && opener.focus) opener.focus();
  }

  function labels() {
    var u = U();
    var b = document.querySelector('.gs-open');
    if (b) { b.setAttribute('aria-label', u.open); b.title = u.open; }
    if (!$('gs')) return;
    $('gs-t').textContent = u.title;
    $('gs-q').placeholder = u.ph;
    $('gs-q').setAttribute('aria-label', u.title);
    $('gs-x').setAttribute('aria-label', u.close);
    $('gs-mic').setAttribute('aria-label', rec ? u.micStop : u.mic);
    $('gs-mic').title = u.mic;
    if (!$('gs').hidden) render();
  }

  var ICON = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
  var MIC = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var X = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function mount() {
    var top = document.querySelector('.top-in'), lang = document.querySelector('.top-in .lang');
    if (!top || !lang) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'gs-open'; b.innerHTML = ICON;
    top.insertBefore(b, lang);
    b.addEventListener('click', open);

    var m = document.createElement('div');
    m.className = 'gs'; m.id = 'gs'; m.hidden = true;
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'gs-t');
    m.innerHTML = '<div class="gs-back" data-gs-close></div><div class="gs-panel">' +
      '<h2 class="sr" id="gs-t"></h2>' +
      '<div class="gs-bar"><span class="gs-ic">' + ICON + '</span>' +
      '<input id="gs-q" type="search" autocomplete="off" enterkeyhint="search">' +
      '<button type="button" class="gs-mic" id="gs-mic" aria-pressed="false">' + MIC + '</button>' +
      '<button type="button" class="gs-x" id="gs-x" data-gs-close>' + X + '</button></div>' +
      '<p class="gs-status" id="gs-status" aria-live="polite"></p>' +
      '<div class="gs-res" id="gs-res"></div></div>';
    document.body.appendChild(m);

    var timer;
    $('gs-q').addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { loadIndex().then(render); }, 180); });
    $('gs-q').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var a = document.querySelector('.gs-list a'); if (a) a.focus(); } });
    $('gs-mic').addEventListener('click', voice);
    m.addEventListener('click', function (e) {
      if (e.target.closest('[data-gs-close]')) { close(); return; }
      var c = e.target.closest('.gs-chip');
      if (c) { $('gs-q').value = c.textContent; loadIndex().then(render); $('gs-q').focus(); }
      if (e.target.closest('.gs-list a')) { try { sessionStorage.setItem('gs-last', $('gs-q').value); } catch (er) {} close(); }
    });
    m.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(m.querySelectorAll('input,button,a[href]')).filter(function (x) { return x.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    labels();
  }

  /* --- after jumping to a result: a button that reopens the search with the same words --- */
  var RET = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  function showReturn() {
    var q = null; try { q = sessionStorage.getItem('gs-last'); sessionStorage.removeItem('gs-last'); } catch (e) {}
    if (q === null) return;
    var b = $('gs-ret');
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.className = 'gs-ret'; b.id = 'gs-ret';
      document.body.appendChild(b);
      b.addEventListener('click', function () { b.remove(); open(); $('gs-q').value = b.dataset.q; loadIndex().then(render); });
    }
    b.dataset.q = q; b.innerHTML = RET + '<span>' + U().ret + '</span>';
  }

  /* --- arriving from a search result: scroll to the matching text --- */
  function findTarget() {
    var h = location.hash;
    if (h.indexOf('#find=') !== 0) return;
    var want;
    try { want = norm(decodeURIComponent(h.slice(6))); } catch (e) { return; }
    history.replaceState(null, '', location.pathname + location.search);
    if (!want) return;
    var main = document.querySelector('main');
    if (!main) return;
    var bl = blocksOf(main, true), pick = null, i;
    for (i = 0; i < bl.length && !pick; i++) if (bl[i].text.indexOf(want) === 0) pick = bl[i].el;
    for (i = 0; i < bl.length && !pick; i++) if (bl[i].text.indexOf(want.slice(0, 30)) >= 0) pick = bl[i].el;
    if (!pick) return;
    pick.scrollIntoView({ block: 'center' });
    pick.classList.add('gs-flash');
    setTimeout(function () { pick.classList.remove('gs-flash'); }, 2600);
  }

  document.addEventListener('gmba:langchange', function () {
    if (!document.querySelector('.gs-open')) mount(); else labels();
    var rb = $('gs-ret'); if (rb) rb.querySelector('span').textContent = U().ret;
    if (!findTarget.done) { findTarget.done = true; setTimeout(findTarget, 60); }
    if (!showReturn.done) { showReturn.done = true; showReturn(); }
  });
  // a result on the page already open only changes the hash
  window.addEventListener('hashchange', function () { if (location.hash.indexOf('#find=') === 0) { findTarget(); showReturn(); } });
})();
