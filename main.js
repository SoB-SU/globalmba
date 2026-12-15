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
