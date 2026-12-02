/* GlobalMBA Program — home page: text, checklist, airport route link */
(function () {
  'use strict';

  window.PAGE_I18N = {
    en: {
      pageTitle: 'GlobalMBA Program — Soochow University',
      h1: '<span class="hl">Information</span> for GlobalMBA Students',
      sub: 'Your survival guide to studying at Soochow University, Taipei',
      cta: 'Start with your checklist', cta2: 'Plan your airport route',
      factsT: 'Quick Facts about Taiwan', f1: 'Power', f2: 'Currency', f3: 'Country code',
      f4: 'Emergency', f4n: '(no country code needed)', f4a: 'Ambulance & fire', f4b: 'Police',
      whereT: 'Where are you now?',
      c1t: 'Before You Come', c1d: 'Weather, plugs, SIM & bank',
      c2t: 'Arrival', c2d: 'Airport to campus, your way',
      c3t: 'Daily Life', c3d: 'EasyCard, MRT, bus, YouBike',
      c4t: 'Map', c4d: 'Explore the campus and surrounding area',
      c5t: 'Help', c5d: 'Save emergency numbers to your phone',
      quizT: "Think you're ready for Taipei?", quizS: 'Take the Quiz and find out!', quizB: 'Start the Quiz',
      ckT: 'Checklist', ckS: 'Tick things off as you go.', done: '{n} / {t} done', reset: 'Reset checklist',
      allDone: 'All done, See U @ Soochow!',
      ckNote: 'The forms mentioned above will be sent to GlobalMBA students by email or posted in the WhatsApp group, so please keep a close eye on your messages.'
    },
    zh: {
      pageTitle: 'GlobalMBA 學生手冊 — 東吳大學',
      h1: 'GlobalMBA<br><span class="hl">學生手冊</span>',
      sub: '在東吳大學求學的生存指南',
      cta: '從你的待辦事項開始', cta2: '規劃從機場到學校的路線',
      factsT: '台灣生活須知', f1: '電壓', f2: '貨幣', f3: '國碼',
      f4: '緊急電話', f4n: '(不需撥國碼)', f4a: '緊急救護與消防', f4b: '警察報案',
      whereT: '你現在在哪個階段？',
      c1t: '行前準備', c1d: '天氣、插頭、SIM 卡與銀行',
      c2t: '抵達台灣', c2d: '從機場到校園，選擇你的交通方式',
      c3t: '日常生活', c3d: '悠遊卡、捷運、公車、YouBike',
      c4t: '地圖', c4d: '探索校園與周遭環境',
      c5t: 'Help', c5d: '把緊急電話存進手機',
      quizT: '準備好來台北了嗎？', quizS: '做個小測驗就知道！', quizB: '開始測驗',
      ckT: '待辦事項', ckS: '完成就打勾', done: '已完成 {n} / {t}', reset: '重設待辦事項',
      allDone: '全部完成，東吳見！',
      ckNote: '上述所提及的表單會以email寄給GlobalMBA的學生，或傳送到WhatsApp群組，請同學再密切注意訊息。'
    }
  };

  /* ---------- Airport route (Google Maps) ---------- */
  var ORIGIN = '33758桃園市大園區三石里航站南路9號';
  var DEST = '100臺北市中正區建國里貴陽街一段56號';
  function routeUrl(lang) {
    return 'https://www.google.com/maps/dir/?api=1' +
      '&origin=' + encodeURIComponent(ORIGIN) +
      '&destination=' + encodeURIComponent(DEST) +
      '&hl=' + (lang === 'zh' ? 'zh-TW' : 'en');
  }

  /* ---------- Checklist ---------- */
  var CK_KEY = 'scu-gmba-checklist-v2';
  var ITEMS = [
    ['reg', 'Complete the Registration Form', 'Please submit it by the required deadline.', '填寫註冊表單', '請於規定期限內繳交。'],
    ['flight', 'Complete the Flight Information Form', 'Let us know when you land.', '填寫班機資訊表單', '讓我們知道你何時抵達。'],
    ['stay', 'Complete the Local Accommodation Form\nor\nApply for the School Dormitory', "Tell us where you'll stay.", '填寫校外住宿表單\n或\n申請學校宿舍', '告訴我們你會住在哪裡。'],
    ['sim', 'Buy a Taiwan SIM card or eSIM', 'You need to arrange your own internet and mobile service in Taiwan.', '購買台灣 SIM 卡或 eSIM', '同學需自行申辦及處理在台灣所需的網路及電信服務。'],
    ['wa', 'Join the GlobalMBA WhatsApp group', 'Classmates, news, and quick help.', '加入 GlobalMBA WhatsApp 群組', '同學交流、最新消息與即時協助。'],
    ['cash', 'Prepare Taiwan dollars (TWD) in cash for Accident Insurance', 'Pay at orientation to get your Student ID card.', '準備新台幣現金支付意外保險費', '於新生說明會繳費後領取學生證。']
  ];

  var done = {};
  try { done = JSON.parse(window.localStorage.getItem(CK_KEY) || '{}') || {}; } catch (e) { done = {}; }

  function persist() {
    try { window.localStorage.setItem(CK_KEY, JSON.stringify(done)); } catch (e) {}
  }

  function buildList() {
    var ul = document.getElementById('ck-list');
    ITEMS.forEach(function (it) {
      var li = document.createElement('li');
      var label = document.createElement('label');
      label.className = 'ck-item';
      label.setAttribute('data-id', it[0]);
      var input = document.createElement('input');
      input.type = 'checkbox';
      input.addEventListener('change', function () {
        if (input.checked) { done[it[0]] = true; } else { delete done[it[0]]; }
        persist();
        render();
      });
      var circ = document.createElement('span');
      circ.className = 'circ';
      circ.setAttribute('aria-hidden', 'true');
      var txt = document.createElement('span');
      txt.className = 'txt';
      txt.innerHTML = '<span class="tt"></span><span class="ts"></span>';
      label.appendChild(input); label.appendChild(circ); label.appendChild(txt);
      li.appendChild(label);
      ul.appendChild(li);
    });
  }

  function render() {
    var lang = (window.GMBA && window.GMBA.lang) || 'en';
    var t = window.PAGE_I18N[lang];
    var n = 0;
    ITEMS.forEach(function (it) {
      var label = document.querySelector('.ck-item[data-id="' + it[0] + '"]');
      if (!label) return;
      var on = !!done[it[0]];
      if (on) n++;
      label.classList.toggle('done', on);
      label.querySelector('input').checked = on;
      label.querySelector('.tt').textContent = lang === 'zh' ? it[3] : it[1];
      label.querySelector('.ts').textContent = lang === 'zh' ? it[4] : it[2];
    });
    var total = ITEMS.length;
    var pct = Math.round(100 * n / total);
    document.getElementById('ck-pct').textContent = pct + '%';
    document.getElementById('ck-cnt').textContent = t.done.replace('{n}', n).replace('{t}', total);
    var bar = document.getElementById('ck-bar');
    bar.setAttribute('aria-valuenow', pct);
    bar.querySelector('i').style.width = pct + '%';
    document.getElementById('ck-done').hidden = n !== total;

    document.getElementById('route-link').href = routeUrl(lang);
  }

  document.addEventListener('gmba:langchange', render);

  document.addEventListener('DOMContentLoaded', function () {
    buildList();
    document.getElementById('ck-reset').addEventListener('click', function () {
      done = {};
      persist();
      render();
    });
    render();
  });
})();
