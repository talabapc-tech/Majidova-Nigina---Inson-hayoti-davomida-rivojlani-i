/* 1-modul: Inson hayoti davomida rivojlanishi — asboblar:
   hayot bosqichlari ma'lumotnomasi, kalkulyator/tahlilchi, vaziyatli simulyator,
   rivojlanish o'yini, imtihon rejimi, chop etiladigan blanklar */
window.IHR_INIT = function (A) {
  'use strict';
  var P = A.P, M = A.M, V = A.V, view = A.view, $ = A.$, $$ = A.$$, esc = A.esc, rich = A.rich, ic = A.ic;
  var get = A.get, put = A.put, shuffle = A.shuffle, num = A.num, fmt = A.fmt, pad = A.pad, TOPICS = A.TOPICS;
  var R = {}; window.IHR_ROUTES = R;

  var scripts = {};
  function loadScript(src) {
    if (scripts[src]) return scripts[src];
    scripts[src] = new Promise(function (res) {
      var s = document.createElement('script');
      s.src = src; s.onload = function () { res(true); }; s.onerror = function () { delete scripts[src]; res(false); };
      document.head.appendChild(s);
    });
    return scripts[src];
  }
  function head(h1, p, long) { return '<div class="expanded' + (long ? ' long' : '') + '"><h1>' + h1 + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function dstamp(t) { var d = new Date(t); return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }

  /* ======================================================
     ASBOBLAR BOSH SAHIFASI
     ====================================================== */
  R.tools = function () {
    A.setTab('tools'); A.setBar({ title: 'Asboblar' });
    var items = [
      ['#/psa', 'doc', 'Namunaviy PSA (12 soat)', '3 ta rasmiy keys-stadi, 2 vazifa, A.P1–C.D2 mezonlari', 'purple'],
      ['#/guide', 'book', 'Öqitiş qöllanmasi va manbalar', 'Pearson Delivery Guide, 10 ta xalqaro sayt va darsliklar', 'blue'],
      ['#/stages', 'stages', 'Hayot bosqiçlari va PIES', '6 bosqiç böyiça töliq maʼlumotnoma', 'teal'],
      ['#/calc', 'calc', 'Salomatlik va rivojlaniş kalkulyatori', 'BMI, uyqu, jismoniy faollik meʼyorlari (JSST)', 'blue'],
      ['#/sim', 'alert', 'Vaziyatli simulyator (Case-study)', '6 ta tarmoqlanuvçi klinik vaziyat', 'red'],
      ['#/game', 'shuffle', 'Rivojlaniş öyini', 'Körsatkiç qaysi bosqiç va PIES sohasida?', 'orange'],
      ['#/exam', 'clock', 'Imtihon rejimi', '30 savol, 40 daqiqa, A/B/C tahlil', 'green'],
      ['#/blank', 'print', 'Çop etiladigan blanklar', 'Kuzatuv, xronologiya, farovonlik, MDT, PSA haqiqiylik', 'purple'],
      ['#/glossary', 'abc', 'Umumiy luğat', 'Barça atamalar va kartoçkalar', 'teal']
    ];
    var isHttp = /^https?:$/.test(location.protocol);
    view.innerHTML = head('Asboblar', 'Amaliy va mustaqil maşğulotlar uçun') +
      '<div class="list"><div class="tools-grid">' + items.map(function (x) {
        return '<a class="row c-' + x[4] + '" href="' + x[0] + '"><div class="ico">' + ic(x[1]) + '</div><div class="grow"><div class="t">' + x[2] + '</div><div class="s">' + x[3] + '</div></div>' + ic('chev', 'chev') + '</a>';
      }).join('') + '</div></div>' +
      (isHttp ? '<div class="list"><a class="row c-blue" href="https://github.com/talabapc-tech/Majidova-Nigina---Inson-hayoti-davomida-rivojlani-i/archive/refs/heads/main.zip" target="_blank" rel="noopener"><div class="ico">' + ic('download') + '</div><div class="grow"><div class="t">Kompyuter uçun yuklab oliş (ZIP)</div><div class="s">Arxivni yeçib, index.html ni oçing — internetsiz işlaydi</div></div>' + ic('chev', 'chev') + '</a>' +
      ('caches' in window ? '<button class="row c-green" id="offl"><div class="ico">' + ic('download') + '</div><div class="grow"><div class="t">Internetsiz işlaş uçun yuklab oliş</div><div class="s">Barça 20 dars, plakatlar va simulyator qurilmaga saqlanadi</div></div><span class="val"></span></button>' : '') + '</div>' : '') +
      '<div class="footer">' + esc(M.title) + '<br>' + esc(M.org) + '</div>';
    A.onScroll();
    var ob = $('#offl'); if (ob) ob.onclick = function () { offlineAll(ob); };
  };

  function offlineAll(btn) {
    var urls = ['./', 'index.html', 'manifest.webmanifest', 'assets/icon.svg', 'assets/app.css' + V, 'assets/data.js' + V, 'assets/tools.js' + V, 'assets/app.js' + V, 'assets/stages.js' + V, 'assets/scenarios.js' + V, 'assets/psa.js' + V];
    for (var i = 1; i <= 20; i++) { urls.push('assets/topics/u' + pad(i) + '.js' + V); urls.push('assets/posters/p' + pad(i) + '.js' + V); }
    var done = 0, lbl = $('.val', btn); btn.disabled = true;
    caches.open('ihr-v4').then(function (c) {
      return urls.reduce(function (p, u) {
        return p.then(function () { return c.add(u).catch(function () {}).then(function () { done++; lbl.textContent = Math.round(done / urls.length * 100) + '%'; }); });
      }, Promise.resolve());
    }).then(function () { lbl.textContent = '✓'; btn.disabled = false; $('.s', btn).textContent = 'Tayyor: endi internetsiz ham işlaydi'; });
  }
  A.offlineAll = offlineAll;

  /* ======================================================
     HAYOT BOSQICHLARI VA PIES MA'LUMOTNOMASI
     ====================================================== */
  R.stages = function () {
    A.setTab('stages'); A.setBar({ title: 'Hayot bosqiçlari' });
    view.innerHTML = head('Hayot bosqiçlari', '6 bosqiç · PIES yaxlit rivojlaniş modeli') + '<div id="sbody"><div class="spinner"></div></div>';
    A.onScroll();
    loadScript('assets/stages.js' + V).then(function () {
      var data = window.IHR_STAGES || [], el = $('#sbody');
      if (!el || !data.length) return;
      var cur = 0;
      el.innerHTML = '<div class="chips-wrap"><div class="chips" id="schips">' + data.map(function (s, i) {
        return '<button class="chip" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(s.short) + '</button>';
      }).join('') + '</div></div><div id="scard"></div>';
      function draw() {
        var s = data[cur];
        $$('.chip', el).forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-i') === cur); });
        $('#scard', el).innerHTML =
          '<div class="card c-' + s.color + '">' + A.cardH('stages', esc(s.name) + ' (' + esc(s.age) + ')') + '<p>' + esc(s.summary) + '</p>' +
          '<div class="pies-grid">' +
            '<div class="pies-box c-teal"><b>P — Jismoniy rivojlaniş</b><p>' + esc(s.pies.p) + '</p></div>' +
            '<div class="pies-box c-blue"><b>I — Intellektual rivojlaniş</b><p>' + esc(s.pies.i) + '</p></div>' +
            '<div class="pies-box c-purple"><b>E — Hissiy rivojlaniş</b><p>' + esc(s.pies.e) + '</p></div>' +
            '<div class="pies-box c-orange"><b>S — Ijtimoiy rivojlaniş</b><p>' + esc(s.pies.s) + '</p></div>' +
          '</div></div>' +
          '<div class="card">' + A.cardH('check', 'Asosiy körsatkiçlar va nazariyalar') + '<ul>' + s.milestones.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="card c-red">' + A.cardH('heart', 'Keng tarqalgan xavflar va parvariş ehtiyojlari') + '<ul>' + s.care.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
          '<div class="btn-row"><a class="btn tonal" href="#/t/' + s.lesson + '">Tegişli darsni oçiş (' + s.lesson + '-dars)</a></div></div>';
      }
      $$('.chip', el).forEach(function (b) { b.onclick = function () { cur = +b.getAttribute('data-i'); draw(); }; });
      draw();
    });
  };

  /* ======================================================
     SALOMATLIK VA RIVOJLANISH KALKULYATORI (JSST)
     ====================================================== */
  R.calc = function () {
    A.setTab('tools'); A.setBar({ back: '#/tools', title: 'Kalkulyatorlar' });
    view.innerHTML = head('Kalkulyatorlar', 'JSST meʼyorlari va BMI hisoblagiçi') +
      '<div class="card">' + A.cardH('calc', '1. Tana vazni indeksi (BMI / TVI)') +
      '<div class="grid2"><div class="field"><label>Vazn (kg)</label><input id="cw" type="number" value="65" min="15" max="250"></div><div class="field"><label>Böy (sm)</label><input id="ch" type="number" value="168" min="80" max="230"></div></div>' +
      '<div class="result-box" id="cbmi"></div></div>' +
      '<div class="card c-blue">' + A.cardH('clock', '2. Hayot bosqiçi böyiça JSST uyqu va harakat meʼyori') +
      '<div class="field"><label>Hayot bosqiçini tanlang</label><select id="cstage">' +
        '<option value="0">Gödaklik (0–2 yoş)</option><option value="1">Erta bolalik (3–8 yoş)</option><option value="2" selected>Ösmirlik (9–18 yoş)</option>' +
        '<option value="3">Erta kattalik (19–45 yoş)</option><option value="4">Örta kattalik (46–65 yoş)</option><option value="5">Keksalik (65+ yoş)</option>' +
      '</select></div><div class="result-box" id="cwho"></div></div>' +
      '<div class="warn">Hisob-kitoblar va JSST tavsiyalari taʼlim maqsadida berilgan; individual klinik holatda şifokor maslahati zarur.</div>';
    A.onScroll();
    var WHO = [
      ['11–17 soat/sutka', 'Kuniga kamida 180 daq faol öyin va harakat (ekran vaqti 0–1 soatgaça)'],
      ['10–13 soat/sutka', 'Kuniga 60–180 daq faol harakat va oçiq havoda öyin'],
      ['8–10 soat/sutka', 'Kuniga kamida 60 daq örtaça-yuqori jismoniy faollik, haftada 3 marta muşak-suyak maşqlari'],
      ['7–9 soat/sutka', 'Haftasiga 150–300 daq örtaça aerob faollik + haftada 2 marta kuç maşqlari'],
      ['7–9 soat/sutka', 'Haftasiga 150–300 daq aerob faollik, yurak-qon tomir va stress nazorati'],
      ['7–8 soat/sutka', 'Haftasiga 150 daq yengil-örtaça harakat + haftada 3 marta muvozanat va yiqilişdan saqlaniş maşqlari']
    ];
    function updBmi() {
      var w = num($('#cw').value), h = num($('#ch').value) / 100;
      if (!(w > 0) || !(h > 0)) { $('#cbmi').innerHTML = '<b>—</b><small>Musbat qiymatlarni kiriting</small>'; return; }
      var b = w / (h * h);
      var t = b < 18.5 ? 'Vazn yetişmovçiligi' : b < 25 ? 'Meʼyoriy vazn' : b < 30 ? 'Ortiqça vazn' : 'Semizlik (xavf yuqori)';
      $('#cbmi').innerHTML = '<b>' + fmt(b, 1) + ' kg/m²</b><small>' + t + ' · Soğlom oraliq: 18,5–24,9</small>';
    }
    function updWho() {
      var x = WHO[+$('#cstage').value];
      $('#cwho').innerHTML = '<b>Uyqu: ' + x[0] + '</b><small>Jismoniy faollik: ' + x[1] + '</small>';
    }
    $('#cw').oninput = $('#ch').oninput = updBmi;
    $('#cstage').onchange = updWho;
    updBmi(); updWho();
  };

  /* ======================================================
     VAZIYATLI SIMULYATOR (6 TA TARMOQLANUVCHI KEYS-STADI)
     ====================================================== */
  R.sim = function (args) {
    A.setTab('tools'); A.setBar({ back: args && args[0] ? '#/sim' : '#/tools', title: 'Simulyator' });
    view.innerHTML = '<div id="simb"><div class="spinner"></div></div>';
    A.onScroll();
    loadScript('assets/scenarios.js' + V).then(function () {
      var all = (window.IHR_S && window.IHR_S.all) || [], el = $('#simb');
      if (!el) return;
      if (args && args[0]) {
        var sc = all.filter(function (x) { return x.id === args[0]; })[0];
        if (sc) return runSim(el, sc);
      }
      el.innerHTML = head('Vaziyatli simulyator', '6 ta tarmoqlanuvçi klinik va ijtimoiy parvariş vaziyati') +
        '<div class="list"><div class="tools-grid">' + all.map(function (s, i) {
          return '<a class="row c-' + ['teal', 'orange', 'purple', 'red', 'blue', 'green'][i % 6] + '" href="#/sim/' + s.id + '"><div class="ico">' + (i + 1) + '</div><div class="grow"><div class="t">' + esc(s.title) + '</div><div class="s">' + esc(s.stage) + ' · ' + esc(s.level) + '</div></div>' + ic('chev', 'chev') + '</a>';
        }).join('') + '</div></div>';
      A.onScroll();
    });
  };
  function runSim(el, sc) {
    var cur = sc.start, hist = [];
    function draw() {
      var node = sc.nodes[cur];
      var h = head(esc(sc.title), esc(sc.stage) + ' · ' + esc(sc.level), true);
      if (!hist.length) h += '<div class="card c-teal">' + A.cardH('info', 'Vaziyat bayoni') + '<p>' + esc(sc.intro) + '</p></div>';
      if (hist.length) {
        h += '<div class="card">' + A.cardH('check', 'Oldingi qaror izohi') + '<p>' + esc(hist[hist.length - 1].fb) + '</p></div>';
      }
      if (node.end) {
        var col = node.result === 'good' ? 'green' : node.result === 'ok' ? 'orange' : 'red';
        var ttl = node.result === 'good' ? 'Aʼlo qaror!' : node.result === 'ok' ? 'Qisman töğri' : 'Xavfli qaror';
        h += '<div class="card c-' + col + '">' + A.cardH('star', ttl) + '<p>' + esc(node.text) + '</p>' +
          '<div class="btn-row"><button class="btn" id="sagn">Qayta öynaş</button><a class="btn tonal" href="#/sim">Barça vaziyatlar</a></div></div>';
        el.innerHTML = h;
        $('#sagn', el).onclick = function () { cur = sc.start; hist = []; draw(); };
      } else {
        h += '<div class="card">' + A.cardH('person', 'Holat') + '<p>' + esc(node.text) + '</p>' +
          node.opts.map(function (o, i) { return '<button class="case-opt" data-i="' + i + '">' + esc(o.t) + '</button>'; }).join('') + '</div>';
        el.innerHTML = h;
        $$('.case-opt', el).forEach(function (b) {
          b.onclick = function () {
            var o = node.opts[+b.getAttribute('data-i')];
            hist.push(o); cur = o.next; draw(); window.scrollTo(0, 0);
          };
        });
      }
      A.onScroll();
    }
    draw();
  }

  /* ======================================================
     RIVOJLANISH O'YINI
     ====================================================== */
  R.game = function () {
    A.setTab('tools'); A.setBar({ back: '#/tools', title: 'Rivojlaniş öyini' });
    var CARDS = [
      ['Tuğma reflekslar, 12 oyda ilk qadam va sözlar', 'Gödaklik (0–2)'],
      ['Parallel öyindan hamkorlikdagi öyinga ötiş', 'Erta bolalik (3–8)'],
      ['Baloğatga yetişiş, birlamçi va ikkilamçi jinsiy belgilar', 'Ösmirlik (9–18)'],
      ['Jismoniy çöqqi, kasbiy karyera va oila quriş', 'Erta kattalik (19–45)'],
      ['Menopauza, soç oqarişi, «böş uya» sindromi', 'Örta kattalik (46–65)'],
      ['Nafaqaga çiqiş, osteoporoz va kognitiv sekinlaşuv xavfi', 'Keksalik (65+)'],
      ['Yirik va mayda motorika, tana böyi va vazni ösişi', 'P — Jismoniy'],
      ['Til rivojlanişi, xotira, muammoli vaziyatni yeçiş', 'I — Intellektual'],
      ['Boğlaniş (Bowlby), özini baholaş va hissiy barqarorlik', 'E — Hissiy'],
      ['Döstlik, tengdoşlar taʼsiri va jamiyatda rol egallaş', 'S — Ijtimoiy'],
      ['Öroqsimon hujayrali kamqonlik va Xantington kasalligi', 'Genetik omil'],
      ['Emlaşlar, skrining va soğlom ovqatlaniş tarğiboti', 'Profilaktika']
    ];
    var ALL_ANS = ['Gödaklik (0–2)', 'Erta bolalik (3–8)', 'Ösmirlik (9–18)', 'Erta kattalik (19–45)', 'Örta kattalik (46–65)', 'Keksalik (65+)', 'P — Jismoniy', 'I — Intellektual', 'E — Hissiy', 'S — Ijtimoiy', 'Genetik omil', 'Profilaktika'];
    var deck = shuffle(CARDS).slice(0, 10), idx = 0, score = 0;
    function draw() {
      if (idx >= deck.length) {
        var p = Math.round(score / deck.length * 100);
        view.innerHTML = head('Öyin tugadi', '') + '<div class="card result c-teal"><div class="gauge" style="--p:' + p + '"><div><b>' + score + '/' + deck.length + '</b><span>' + p + '%</span></div></div><h2>' + (p >= 80 ? 'Ajoyib natija!' : 'Yana bir bor urinib köring') + '</h2><div class="btn-row"><button class="btn" id="gagn">Qayta öynaş</button></div></div>';
        $('#gagn').onclick = function () { R.game(); };
        A.onScroll(); return;
      }
      var c = deck[idx];
      var opts = shuffle([c[1]].concat(shuffle(ALL_ANS.filter(function (x) { return x !== c[1]; })).slice(0, 3)));
      view.innerHTML = head('Rivojlaniş öyini', 'Mos bosqiç, PIES sohasi yoki omilni toping') +
        '<div class="q-meta"><span>Raund ' + (idx + 1) + ' / ' + deck.length + '</span><span>Ball: ' + score + '</span></div><div class="q-bar"><i style="width:' + (idx / deck.length * 100) + '%"></i></div>' +
        '<div class="card"><div class="q-text" style="margin:0">' + esc(c[0]) + '</div></div>' +
        opts.map(function (o, k) { return '<button class="opt" data-v="' + esc(o) + '"><span class="let">' + 'ABCD'[k] + '</span><span>' + esc(o) + '</span></button>'; }).join('') + '<div id="gnx"></div>';
      $$('.opt', view).forEach(function (b) {
        b.onclick = function () {
          var ok = b.getAttribute('data-v') === c[1];
          if (ok) score++;
          $$('.opt', view).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-v') === c[1]) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
          if (!ok && get('exWrong', true)) {
            $('#gnx').innerHTML = '<div class="explain bad"><b>✕ Notöğri. Töğri javob: ' + esc(c[1]) + '</b><div style="margin-top:4px">«' + esc(c[0]) + '» körsatkiçi «' + esc(c[1]) + '» guruhiga tegişli.</div></div><div class="btn-row"><button class="btn" id="gstep">Keyingi</button></div>';
            $('#gstep').onclick = function () { idx++; draw(); };
          } else {
            setTimeout(function () { idx++; draw(); }, 750);
          }
        };
      });
      A.onScroll();
    }
    draw();
  };

  /* ======================================================
     IMTIHON REJIMI (30 SAVOL, 40 DAQIQA)
     ====================================================== */
  var examTid = null;
  R.exam = function (args) {
    if (examTid) { clearInterval(examTid); examTid = null; }
    A.setTab('tests');
    if (args && args[0] === 'run') {
      A.setBar({ back: '#/exam', title: 'Imtihon' });
      view.innerHTML = '<div class="spinner"></div>';
      A.loadAll().then(function (arr) {
        var pool = [];
        arr.forEach(function (d, ti) {
          if (d && d.tests) d.tests.forEach(function (q) { pool.push({ q: q.q, o: q.o, a: q.a, e: q.e || '', sec: TOPICS[ti].sec.n }); });
        });
        if (!pool.length) { view.innerHTML = '<div class="empty">Savollar topilmadi.</div>'; return; }
        var qs = shuffle(pool).slice(0, 30).map(function (q) {
          var ord = shuffle(q.o.map(function (_, i) { return i; }));
          return { q: q.q, o: ord.map(function (i) { return q.o[i]; }), a: ord.indexOf(q.a), e: q.e, sec: q.sec };
        });
        var ans = new Array(qs.length).fill(-1), cur = 0, secLeft = 40 * 60;
        examTid = setInterval(function () {
          var tm = $('#etm');
          if (!tm || !document.body.contains(tm)) { clearInterval(examTid); examTid = null; return; }
          secLeft--;
          tm.textContent = pad(Math.floor(secLeft / 60)) + ':' + pad(secLeft % 60);
          if (secLeft < 300) tm.classList.add('low');
          if (secLeft <= 0) finish();
        }, 1000);
        function draw() {
          var q = qs[cur];
          view.innerHTML = '<div class="exam-top"><b>Savol ' + (cur + 1) + ' / ' + qs.length + '</b><span class="timer' + (secLeft < 300 ? ' low' : '') + '" id="etm">' + pad(Math.floor(secLeft / 60)) + ':' + pad(secLeft % 60) + '</span></div>' +
            '<div class="qgrid">' + qs.map(function (_, i) { return '<button class="qn' + (i === cur ? ' cur' : ans[i] >= 0 ? ' done' : '') + '" data-i="' + i + '">' + (i + 1) + '</button>'; }).join('') + '</div>' +
            '<div class="q-text">' + rich(q.q) + '</div>' +
            q.o.map(function (o, k) { return '<button class="opt' + (ans[cur] === k ? ' sel' : '') + '" data-k="' + k + '"><span class="let">' + 'ABCD'[k] + '</span><span>' + rich(o) + '</span></button>'; }).join('') +
            '<div class="btn-row"><button class="btn gray" id="epv"' + (cur ? '' : ' disabled') + '>Oldingi</button><button class="btn" id="enx">' + (cur + 1 < qs.length ? 'Keyingi' : 'Yakunlaş') + '</button></div>';
          $$('.qn', view).forEach(function (b) { b.onclick = function () { cur = +b.getAttribute('data-i'); draw(); }; });
          $$('.opt', view).forEach(function (b) { b.onclick = function () { ans[cur] = +b.getAttribute('data-k'); draw(); }; });
          $('#epv').onclick = function () { cur--; draw(); };
          $('#enx').onclick = function () { if (cur + 1 < qs.length) { cur++; draw(); } else finish(); };
        }
        function finish() {
          if (examTid) { clearInterval(examTid); examTid = null; }
          var ok = 0, byS = { A: [0, 0], B: [0, 0], C: [0, 0] }, wrong = [];
          qs.forEach(function (q, i) {
            byS[q.sec][1]++;
            if (ans[i] === q.a) { ok++; byS[q.sec][0]++; } else wrong.push(q);
          });
          var p = Math.round(ok / qs.length * 100), g = A.grade(p);
          var ex = get('exams', []); ex.push({ p: p, ok: ok, n: qs.length, g: g[2], at: dstamp(Date.now()) }); put('exams', ex.slice(-15));
          view.innerHTML = '<div class="card result c-' + g[1] + '"><div class="gauge" style="--p:' + p + '"><div><b>' + p + '%</b><span>' + ok + ' / ' + qs.length + '</span></div></div><h2>' + g[0] + '</h2><p class="muted">Baho: ' + g[2] + '</p></div>' +
            '<div class="card">' + A.cardH('chart', 'Öquv maqsadlari böyiça natija') +
            ['A', 'B', 'C'].map(function (s, si) {
              var sp = byS[s][1] ? Math.round(byS[s][0] / byS[s][1] * 100) : 0;
              return '<div class="sec-res c-' + ['teal', 'purple', 'blue'][si] + '"><b>' + s + ' maqsad</b><div class="bar"><i style="width:' + sp + '%"></i></div><span>' + byS[s][0] + '/' + byS[s][1] + ' (' + sp + '%)</span></div>';
            }).join('') + '<div class="btn-row"><a class="btn tonal" href="#/tests">Testlar sahifasiga</a></div></div>' +
            (wrong.length ? '<div class="sub-h">Xato qilingan savollar</div><div class="list">' + wrong.map(function (q) {
              return '<div class="row noicon" style="cursor:default"><div class="grow"><div class="t">' + rich(q.q) + '</div><div class="s" style="color:var(--green)">✓ ' + rich(q.o[q.a]) + '</div>' + (q.e ? '<div class="s" style="color:var(--text2);margin-top:4px">' + rich(q.e) + '</div>' : '') + '</div></div>';
            }).join('') + '</div>' : '');
        }
        draw();
      });
      return;
    }
    A.setBar({ back: '#/tests', title: 'Imtihon' });
    view.innerHTML = head('Imtihon rejimi', '30 ta savol · 40 daqiqa · A, B, C öquv maqsadlari böyiça') +
      '<div class="card"><p>Imtihonda barça 20 darsdan tasodifiy 30 ta savol beriladi. Yakunida umumiy ball va har bir öquv maqsadi (A, B, C) böyiça natija körsatiladi.</p><div class="btn-row"><a class="btn" href="#/exam/run">Imtihonni boşlaş</a></div></div>';
    A.onScroll();
  };

  /* ======================================================
     CHOP ETILADIGAN BLANKLAR
     ====================================================== */
  R.blank = function () {
    A.setTab('tools'); A.setBar({ back: '#/tools', title: 'Blanklar' });
    var BLANKS = [
      {
        t: '1. Gödak rivojlanişi kuzatuv varaqasi (A1)',
        html: '<div class="blank"><h4>1-modul: Inson hayoti davomida rivojlanişi (A1)</h4><h3>GÖDAKLIK DAVRI KUZATUV VARAQASI (0–2 YOŞ)</h3>' +
          '<div class="ln-f"><b>Talaba F.I.Ş.:</b></div><div class="ln-f"><b>Guruh / Sana:</b></div>' +
          '<table><tr><th>Rivojlaniş sohasi (PIES)</th><th>Kuzatilgan xulq-atvor / könikma</th><th>Yoş oraliği</th><th>Izoh</th></tr>' +
          '<tr><td><b>Jismoniy (yirik motorika)</b></td><td></td><td></td><td></td></tr>' +
          '<tr><td><b>Jismoniy (mayda motorika)</b></td><td></td><td></td><td></td></tr>' +
          '<tr><td><b>Intellektual (til/idrok)</b></td><td></td><td></td><td></td></tr>' +
          '<tr><td><b>Hissiy (boğlaniş)</b></td><td></td><td></td><td></td></tr>' +
          '<tr><td><b>Ijtimoiy (muloqot)</b></td><td></td><td></td><td></td></tr></table></div>'
      },
      {
        t: '2. Hayot yöli PIES xronologiyasi',
        html: '<div class="blank"><h4>1-modul: Inson hayoti davomida rivojlanişi</h4><h3>OLTI HAYOT BOSQIÇI PIES XRONOLOGIYASI</h3>' +
          '<table><tr><th>Hayot bosqiçi</th><th>Yoş</th><th>Jismoniy (P)</th><th>Intellektual (I)</th><th>Hissiy (E)</th><th>Ijtimoiy (S)</th></tr>' +
          '<tr><td>Gödaklik</td><td>0–2</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>Erta bolalik</td><td>3–8</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>Ösmirlik</td><td>9–18</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>Erta kattalik</td><td>19–45</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>Örta kattalik</td><td>46–65</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>Keksalik</td><td>65+</td><td></td><td></td><td></td><td></td></tr></table></div>'
      },
      {
        t: '3. Keksalik davri farovonlik va MDT parvariş rejasi (A6 / C4)',
        html: '<div class="blank"><h4>Şaxsga yönaltirilgan köp tarmoqli parvariş</h4><h3>ŞAXSIY FAROVONLIK VA PARVARIŞ REJASI</h3>' +
          '<div class="ln-f"><b>Şaxs ismi va yoşi:</b></div><div class="ln-f"><b>Asosiy soğliq va parvariş ehtiyojlari:</b></div>' +
          '<table><tr><th>Yönaliş</th><th>Joriy holat / qiyinçilik</th><th>Jalb etiladigan mutaxassis (MDT)</th><th>Kutilayotgan natija</th></tr>' +
          '<tr><td>Harakatlaniş va jismoniy salomatlik</td><td></td><td></td><td></td></tr>' +
          '<tr><td>Ruhiy va hissiy farovonlik</td><td></td><td></td><td></td></tr>' +
          '<tr><td>Ijtimoiy aloqa va yaşaş şaroiti</td><td></td><td></td><td></td></tr>' +
          '<tr><td>Ovqatlaniş va profilaktika</td><td></td><td></td><td></td></tr></table>' +
          '<div class="ln-f"><b>Şaxsning öz fikri va roziligi:</b></div></div>'
      },
      {
        t: '4. PSA Haqiqiylikni tasdiqlaş varaqasi',
        html: '<div class="blank"><h4>Pearson BTEC International 3-daraja · 1-modul: Inson hayoti davomida rivojlanişi</h4><h3>PSA HAQIQIYLIKNI TASDIQLAŞ VARAQASI</h3>' +
          '<div class="ln-f"><b>Talaba F.I.Ş.:</b></div><div class="ln-f"><b>Guruh / Markaz:</b></div>' +
          '<div class="ln-f"><b>Topşiriq nomi:</b> Inson ösişi va rivojlanişi (1- va 2-vazifa, ~12 soat)</div>' +
          '<table><tr><th>Vazifa</th><th>Topşirilgan dalil formati (matn / audio-video / taqdimot)</th><th>Harvard havola</th><th>Topşiriş sanasi</th></tr>' +
          '<tr><td><b>1-vazifa: Keys-stadilar tahlili</b> (A.P1–AB.D1)</td><td></td><td>☐ Ha</td><td></td></tr>' +
          '<tr><td><b>2-vazifa: Salomatlik kampaniyasi</b> (C.P5–C.D2)</td><td></td><td>☐ Ha</td><td></td></tr></table>' +
          '<p style="font-size:13px;margin:12px 0">Men uşbu baholaş işida taqdim etilgan barça dalillar özim tomonidan mustaqil bajarilganini va boşqa manbalardan olingan maʼlumotlar Harvard uslubida havola qilinganini tasdiqlayman.</p>' +
          '<div class="ln-f"><b>Talaba imzosi va sana:</b></div><div class="ln-f"><b>Baholovçi öqituvçi (Majidova Nigina) imzosi:</b></div></div>'
      }
    ];
    var cur = 0;
    view.innerHTML = head('Blanklar', 'Çop etiş yoki PDF sifatida saqlaş uçun') +
      '<div class="chips-wrap"><div class="chips">' + BLANKS.map(function (b, i) { return '<button class="chip" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(b.t) + '</button>'; }).join('') + '</div></div>' +
      '<div id="bprev"></div><div class="btn-row"><button class="btn" id="bpr">' + ic('print') + 'Çop etiş / PDF saqlaş</button></div>';
    function draw() {
      $$('.chip', view).forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-i') === cur); });
      $('#bprev').innerHTML = BLANKS[cur].html;
    }
    $$('.chip', view).forEach(function (b) { b.onclick = function () { cur = +b.getAttribute('data-i'); draw(); }; });
    $('#bpr').onclick = function () { A.printHtml(BLANKS[cur].html, cur === 1); };
    draw();
    A.onScroll();
  };

  /* ======================================================
     NAMUNAVIY PSA (PEARSON BAHOLAŞ TOPŞIRIĞI — 12 SOAT)
     ====================================================== */
  R.psa = function () {
    A.setTab('tools'); A.setBar({ back: '#/tools', title: 'Namunaviy PSA' });
    view.innerHTML = head('Namunaviy PSA', 'Pearson tomonidan belgilangan topşiriq · 12 soat · 3 keys-stadi') + '<div id="psabody"><div class="spinner"></div></div>';
    A.onScroll();
    loadScript('assets/psa.js' + V).then(function () {
      var D = window.IHR_PSA, el = $('#psabody');
      if (!el || !D) return;
      var TABS = [['ov', 'Umumiy'], ['cs', '3 ta Keys-stadi'], ['tk', '1- va 2-vazifa'], ['cr', 'Mezonlar (A.P1–C.D2)']];
      var cur = 'ov';
      el.innerHTML = '<div class="chips-wrap"><div class="chips" id="psach">' + TABS.map(function (t) {
        return '<button class="chip" data-t="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '">' + t[1] + '</button>';
      }).join('') + '</div></div><div id="psac"></div>';
      function draw() {
        $$('.chip', el).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t') === cur); });
        var box = $('#psac', el);
        if (cur === 'ov') {
          box.innerHTML =
            '<div class="card c-purple">' + A.cardH('star', esc(D.meta.task_name)) +
            '<p class="muted">' + esc(D.meta.level) + ' · ' + esc(D.meta.hours) + '</p>' +
            '<p>' + esc(D.meta.context) + '</p>' +
            '<div class="btn-row"><a class="btn tonal" href="assets/docs/psa_namuna.docx" download>' + ic('download') + 'Rasmiy PSA (.docx)</a><a class="btn tonal" href="#/blank">' + ic('print') + 'Haqiqiylik varaqasi</a></div></div>' +
            '<div class="card c-teal">' + A.cardH('person', 'Talabalar uçun qoidalar') + '<ul>' + D.rules.student.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="card c-orange">' + A.cardH('info', 'Öqituvçilar uçun baholaş şartlari') + '<ul>' + D.rules.teacher.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
        } else if (cur === 'cs') {
          box.innerHTML = D.cases.map(function (c) {
            return '<div class="card c-' + c.color + '">' + A.cardH('person', esc(c.name) + ' (' + esc(c.age) + ')') +
              '<p>' + esc(c.bg) + '</p>' +
              '<p><b>Soğliq holati:</b> ' + esc(c.condition) + '<br><b>Salomatlikni mustahkamlaş yönalişi:</b> ' + esc(c.focus) + '</p>' +
              '<div class="sub-lbl">Hayot bosqiçlari</div><ul>' + c.stages.map(function (s) { return '<li><b>' + esc(s[0]) + ':</b> ' + esc(s[1]) + '</li>'; }).join('') + '</ul>' +
              '<div class="sub-lbl">Taʼsir qiluvçi omillar</div><ul>' + c.factors.map(function (f) { return '<li><b>' + esc(f[0]) + ':</b> ' + esc(f[1]) + '</li>'; }).join('') + '</ul>' +
              '<div class="sub-lbl">Soğliqdagi tengsizlik va kamsitiş</div><ul>' + c.inequality.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul>' +
              '<div class="sub-lbl">Iştirök etuvçi mutaxassislar</div><ul>' + c.pros.map(function (p) { return '<li><b>' + esc(p[0]) + ':</b> ' + esc(p[1]) + '</li>'; }).join('') + '</ul></div>';
          }).join('');
        } else if (cur === 'tk') {
          box.innerHTML = D.tasks.map(function (t, i) {
            return '<div class="card c-' + (i ? 'blue' : 'purple') + '">' + A.cardH('doc', esc(t.num + ': ' + t.title)) +
              '<p><span class="badge ' + (i ? 'C' : 'B') + '">' + esc(t.codes) + '</span></p>' +
              '<p>' + esc(t.desc) + '</p>' +
              '<div class="sub-lbl">Javobga qöyiladigan talablar</div><ul>' + t.reqs.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
              '<div class="sub-lbl">Talab etiladigan dalillar röyxati</div><ul>' + t.evidence.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul></div>';
          }).join('');
        } else {
          var col = { Pass: 'orange', Merit: 'blue', Distinction: 'green' };
          function critList(arr) {
            return arr.map(function (x) {
              return '<div class="crit c-' + (col[x[1]] || 'teal') + '"><div class="g" style="font-size:13px">' + esc(x[0]) + '</div><div><b>' + esc(x[1]) + '</b><p>' + esc(x[2]) + '</p></div></div>';
            }).join('');
          }
          box.innerHTML = '<div class="card">' + A.cardH('star', 'A va B öquv maqsadlari (1-vazifa)') + critList(D.criteria.ab) + '</div>' +
            '<div class="card">' + A.cardH('star', 'C öquv maqsadi (2-vazifa)') + critList(D.criteria.c) + '</div>';
        }
      }
      $$('.chip', el).forEach(function (b) { b.onclick = function () { cur = b.getAttribute('data-t'); draw(); }; });
      draw();
    });
  };

  /* ======================================================
     ÖQITIŞ QÖLLANMASI VA XALQARO MANBALAR (DELIVERY GUIDE)
     ====================================================== */
  R.guide = function () {
    A.setTab('tools'); A.setBar({ back: '#/tools', title: 'Öqitiş qöllanmasi' });
    view.innerHTML = head('Öqitiş qöllanmasi', 'Pearson Delivery Guide · metodika, veb-saytlar va darsliklar') + '<div id="gdbody"><div class="spinner"></div></div>';
    A.onScroll();
    loadScript('assets/psa.js' + V).then(function () {
      var D = window.IHR_PSA, el = $('#gdbody');
      if (!el || !D) return;
      var G = D.guide;
      el.innerHTML =
        '<div class="card c-teal">' + A.cardH('book', 'Modulga yondaşuv (60 soat / 12 soat PSA)') + '<p>' + esc(G.approach) + '</p>' +
        '<div class="btn-row"><a class="btn tonal" href="assets/docs/oqitish_qollanmasi.docx" download>' + ic('download') + 'Öqitiş qöllanmasi (.docx)</a><a class="btn tonal" href="#/psa">' + ic('doc') + 'Namunaviy PSA</a></div></div>' +
        '<div class="card">' + A.cardH('stages', 'A, B, C öquv maqsadlarini öqitiş metodikasi') +
        G.aims.map(function (a, i) {
          return '<div class="crit c-' + ['teal', 'purple', 'blue'][i] + '"><div class="g">' + 'ABC'[i] + '</div><div><b>' + esc(a[0]) + '</b><p>' + esc(a[1]) + '</p></div></div>';
        }).join('') + '</div>' +
        '<div class="sub-h">Tavsiya etilgan xalqaro veb-saytlar (10 ta)</div><div class="list">' +
        G.websites.map(function (w) {
          return '<a class="row c-blue" href="' + esc(w[1]) + '" target="_blank" rel="noopener"><div class="ico">' + ic('info') + '</div><div class="grow"><div class="t">' + esc(w[0]) + '</div><div class="s">' + esc(w[2]) + '</div></div>' + ic('chev', 'chev') + '</a>';
        }).join('') + '</div>' +
        '<div class="card">' + A.cardH('abc', 'Rasmiy Pearson darsliklari') + '<ul>' + G.books.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div>';
    });
  };
};
