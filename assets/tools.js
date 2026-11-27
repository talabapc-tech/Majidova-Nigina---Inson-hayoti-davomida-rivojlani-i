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
      ['#/stages', 'stages', 'Hayot bosqichlari va PIES', '6 bosqich bo‘yicha to‘liq ma’lumotnoma', 'teal'],
      ['#/calc', 'calc', 'Salomatlik va rivojlanish kalkulyatori', 'BMI, uyqu, jismoniy faollik me’yorlari (JSST)', 'blue'],
      ['#/sim', 'alert', 'Vaziyatli simulyator (Case-study)', '6 ta tarmoqlanuvchi klinik vaziyat', 'red'],
      ['#/game', 'shuffle', 'Rivojlanish o‘yini', 'Ko‘rsatkich qaysi bosqich va PIES sohasida?', 'orange'],
      ['#/exam', 'clock', 'Imtihon rejimi', '30 savol, 40 daqiqa, A/B/C tahlil', 'green'],
      ['#/blank', 'print', 'Chop etiladigan blanklar', 'Kuzatuv, xronologiya, farovonlik, MDT, baholash', 'purple'],
      ['#/glossary', 'abc', 'Umumiy lug‘at', 'Barcha atamalar va kartochkalar', 'teal']
    ];
    view.innerHTML = head('Asboblar', 'Amaliy va mustaqil mashg‘ulotlar uchun') +
      '<div class="list">' + items.map(function (x) {
        return '<a class="row c-' + x[4] + '" href="' + x[0] + '"><div class="ico">' + ic(x[1]) + '</div><div class="grow"><div class="t">' + x[2] + '</div><div class="s">' + x[3] + '</div></div>' + ic('chev', 'chev') + '</a>';
      }).join('') + '</div>' +
      ('caches' in window && /^https?:$/.test(location.protocol) ? '<div class="list"><button class="row c-green" id="offl"><div class="ico">' + ic('download') + '</div><div class="grow"><div class="t">Internetsiz ishlash uchun yuklab olish</div><div class="s">Barcha 20 dars, plakatlar va simulyator qurilmaga saqlanadi</div></div><span class="val"></span></button></div>' : '') +
      '<div class="footer">' + esc(M.title) + '<br>' + esc(M.org) + '</div>';
    A.onScroll();
    var ob = $('#offl'); if (ob) ob.onclick = function () { offlineAll(ob); };
  };

  function offlineAll(btn) {
    var urls = ['./', 'index.html', 'manifest.webmanifest', 'assets/icon.svg', 'assets/app.css' + V, 'assets/data.js' + V, 'assets/tools.js' + V, 'assets/app.js' + V, 'assets/stages.js' + V, 'assets/scenarios.js' + V];
    for (var i = 1; i <= 20; i++) { urls.push('assets/topics/u' + pad(i) + '.js' + V); urls.push('assets/posters/p' + pad(i) + '.js' + V); }
    var done = 0, lbl = $('.val', btn); btn.disabled = true;
    caches.open('ihr-v1').then(function (c) {
      return urls.reduce(function (p, u) {
        return p.then(function () { return c.add(u).catch(function () {}).then(function () { done++; lbl.textContent = Math.round(done / urls.length * 100) + '%'; }); });
      }, Promise.resolve());
    }).then(function () { lbl.textContent = '✓'; btn.disabled = false; $('.s', btn).textContent = 'Tayyor: endi internetsiz ham ishlaydi'; });
  }

  /* ======================================================
     HAYOT BOSQICHLARI VA PIES MA'LUMOTNOMASI
     ====================================================== */
  R.stages = function () {
    A.setTab('stages'); A.setBar({ title: 'Hayot bosqichlari' });
    view.innerHTML = head('Hayot bosqichlari', '6 bosqich · PIES yaxlit rivojlanish modeli') + '<div id="sbody"><div class="spinner"></div></div>';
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
            '<div class="pies-box c-teal"><b>P — Jismoniy rivojlanish</b><p>' + esc(s.pies.p) + '</p></div>' +
            '<div class="pies-box c-blue"><b>I — Intellektual rivojlanish</b><p>' + esc(s.pies.i) + '</p></div>' +
            '<div class="pies-box c-purple"><b>E — Hissiy rivojlanish</b><p>' + esc(s.pies.e) + '</p></div>' +
            '<div class="pies-box c-orange"><b>S — Ijtimoiy rivojlanish</b><p>' + esc(s.pies.s) + '</p></div>' +
          '</div></div>' +
          '<div class="card">' + A.cardH('check', 'Asosiy ko‘rsatkichlar va nazariyalar') + '<ul>' + s.milestones.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="card c-red">' + A.cardH('heart', 'Keng tarqalgan xavflar va parvarish ehtiyojlari') + '<ul>' + s.care.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
          '<div class="btn-row"><a class="btn tonal" href="#/t/' + s.lesson + '">Tegishli darsni ochish (' + s.lesson + '-dars)</a></div></div>';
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
    view.innerHTML = head('Kalkulyatorlar', 'JSST me’yorlari va BMI hisoblagichi') +
      '<div class="card">' + A.cardH('calc', '1. Tana vazni indeksi (BMI / TVI)') +
      '<div class="grid2"><div class="field"><label>Vazn (kg)</label><input id="cw" type="number" value="65" min="15" max="250"></div><div class="field"><label>Bo‘y (sm)</label><input id="ch" type="number" value="168" min="80" max="230"></div></div>' +
      '<div class="result-box" id="cbmi"></div></div>' +
      '<div class="card c-blue">' + A.cardH('clock', '2. Hayot bosqichi bo‘yicha JSST uyqu va harakat me’yori') +
      '<div class="field"><label>Hayot bosqichini tanlang</label><select id="cstage">' +
        '<option value="0">Go‘daklik (0–2 yosh)</option><option value="1">Erta bolalik (3–8 yosh)</option><option value="2" selected>O‘smirlik (9–18 yosh)</option>' +
        '<option value="3">Erta kattalik (19–45 yosh)</option><option value="4">O‘rta kattalik (46–65 yosh)</option><option value="5">Keksalik (65+ yosh)</option>' +
      '</select></div><div class="result-box" id="cwho"></div></div>' +
      '<div class="warn">Hisob-kitoblar va JSST tavsiyalari ta’lim maqsadida berilgan; individual klinik holatda shifokor maslahati zarur.</div>';
    A.onScroll();
    var WHO = [
      ['11–17 soat/sutka', 'Kuniga kamida 180 daq faol o‘yin va harakat (ekran vaqti 0–1 soatgacha)'],
      ['10–13 soat/sutka', 'Kuniga 60–180 daq faol harakat va ochiq havoda o‘yin'],
      ['8–10 soat/sutka', 'Kuniga kamida 60 daq o‘rtacha-yuqori jismoniy faollik, haftada 3 marta mushak-suyak mashqlari'],
      ['7–9 soat/sutka', 'Haftasiga 150–300 daq o‘rtacha aerob faollik + haftada 2 marta kuch mashqlari'],
      ['7–9 soat/sutka', 'Haftasiga 150–300 daq aerob faollik, yurak-qon tomir va stress nazorati'],
      ['7–8 soat/sutka', 'Haftasiga 150 daq yengil-o‘rtacha harakat + haftada 3 marta muvozanat va yiqilishdan saqlanish mashqlari']
    ];
    function updBmi() {
      var w = num($('#cw').value), h = num($('#ch').value) / 100;
      if (!w || !h) return;
      var b = w / (h * h);
      var t = b < 18.5 ? 'Vazn yetishmovchiligi' : b < 25 ? 'Me’yoriy vazn' : b < 30 ? 'Ortiqcha vazn' : 'Semizlik (xavf yuqori)';
      $('#cbmi').innerHTML = '<b>' + fmt(b, 1) + ' kg/m²</b><small>' + t + ' · Sog‘lom oraliq: 18,5–24,9</small>';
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
      el.innerHTML = head('Vaziyatli simulyator', '6 ta tarmoqlanuvchi klinik va ijtimoiy parvarish vaziyati') +
        '<div class="list">' + all.map(function (s, i) {
          return '<a class="row c-' + ['teal', 'orange', 'purple', 'red', 'blue', 'green'][i % 6] + '" href="#/sim/' + s.id + '"><div class="ico">' + (i + 1) + '</div><div class="grow"><div class="t">' + esc(s.title) + '</div><div class="s">' + esc(s.stage) + ' · ' + esc(s.level) + '</div></div>' + ic('chev', 'chev') + '</a>';
        }).join('') + '</div>';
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
        var ttl = node.result === 'good' ? 'A’lo qaror!' : node.result === 'ok' ? 'Qisman to‘g‘ri' : 'Xavfli qaror';
        h += '<div class="card c-' + col + '">' + A.cardH('star', ttl) + '<p>' + esc(node.text) + '</p>' +
          '<div class="btn-row"><button class="btn" id="sagn">Qayta o‘ynash</button><a class="btn tonal" href="#/sim">Barcha vaziyatlar</a></div></div>';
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
    A.setTab('tools'); A.setBar({ back: '#/tools', title: 'Rivojlanish o‘yini' });
    var CARDS = [
      ['Tug‘ma reflekslar, 12 oyda ilk qadam va so‘zlar', 'Go‘daklik (0–2)'],
      ['Parallel o‘yindan hamkorlikdagi o‘yinga o‘tish', 'Erta bolalik (3–8)'],
      ['Balog‘atga yetishish, birlamchi va ikkilamchi jinsiy belgilar', 'O‘smirlik (9–18)'],
      ['Jismoniy cho‘qqi, kasbiy karyera va oila qurish', 'Erta kattalik (19–45)'],
      ['Menopauza, soch oqarishi, «bo‘sh uya» sindromi', 'O‘rta kattalik (46–65)'],
      ['Nafaqaga chiqish, osteoporoz va kognitiv sekinlashuv xavfi', 'Keksalik (65+)'],
      ['Yirik va mayda motorika, tana bo‘yi va vazni o‘sishi', 'P — Jismoniy'],
      ['Til rivojlanishi, xotira, muammoli vaziyatni yechish', 'I — Intellektual'],
      ['Bog‘lanish (Bowlby), o‘zini baholash va hissiy barqarorlik', 'E — Hissiy'],
      ['Do‘stlik, tengdoshlar ta’siri va jamiyatda rol egallash', 'S — Ijtimoiy'],
      ['O‘roqsimon hujayrali kamqonlik va Xantington kasalligi', 'Genetik omil'],
      ['Emlashlar, skrining va sog‘lom ovqatlanish targ‘iboti', 'Profilaktika']
    ];
    var ALL_ANS = ['Go‘daklik (0–2)', 'Erta bolalik (3–8)', 'O‘smirlik (9–18)', 'Erta kattalik (19–45)', 'O‘rta kattalik (46–65)', 'Keksalik (65+)', 'P — Jismoniy', 'I — Intellektual', 'E — Hissiy', 'S — Ijtimoiy', 'Genetik omil', 'Profilaktika'];
    var deck = shuffle(CARDS).slice(0, 10), idx = 0, score = 0;
    function draw() {
      if (idx >= deck.length) {
        var p = Math.round(score / deck.length * 100);
        view.innerHTML = head('O‘yin tugadi', '') + '<div class="card result c-teal"><div class="gauge" style="--p:' + p + '"><div><b>' + score + '/' + deck.length + '</b><span>' + p + '%</span></div></div><h2>' + (p >= 80 ? 'Ajoyib natija!' : 'Yana bir bor urinib ko‘ring') + '</h2><div class="btn-row"><button class="btn" id="gagn">Qayta o‘ynash</button></div></div>';
        $('#gagn').onclick = function () { R.game(); };
        A.onScroll(); return;
      }
      var c = deck[idx];
      var opts = shuffle([c[1]].concat(shuffle(ALL_ANS.filter(function (x) { return x !== c[1]; })).slice(0, 3)));
      view.innerHTML = head('Rivojlanish o‘yini', 'Mos bosqich, PIES sohasi yoki omilni toping') +
        '<div class="q-meta"><span>Raund ' + (idx + 1) + ' / ' + deck.length + '</span><span>Ball: ' + score + '</span></div><div class="q-bar"><i style="width:' + (idx / deck.length * 100) + '%"></i></div>' +
        '<div class="card"><div class="q-text" style="margin:0">' + esc(c[0]) + '</div></div>' +
        opts.map(function (o, k) { return '<button class="opt" data-v="' + esc(o) + '"><span class="let">' + 'ABCD'[k] + '</span><span>' + esc(o) + '</span></button>'; }).join('');
      $$('.opt', view).forEach(function (b) {
        b.onclick = function () {
          var ok = b.getAttribute('data-v') === c[1];
          if (ok) score++;
          $$('.opt', view).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-v') === c[1]) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
          setTimeout(function () { idx++; draw(); }, 750);
        };
      });
      A.onScroll();
    }
    draw();
  };

  /* ======================================================
     IMTIHON REJIMI (30 SAVOL, 40 DAQIQA)
     ====================================================== */
  R.exam = function () {
    A.setTab('tests'); A.setBar({ back: '#/tests', title: 'Imtihon' });
    view.innerHTML = head('Imtihon rejimi', '30 ta savol · 40 daqiqa · A, B, C o‘quv maqsadlari bo‘yicha') +
      '<div class="card"><p>Imtihonda barcha 20 darsdan tasodifiy 30 ta savol beriladi. Yakunida umumiy ball va har bir o‘quv maqsadi (A, B, C) bo‘yicha natija ko‘rsatiladi.</p><div class="btn-row"><button class="btn" id="estart">Imtihonni boshlash</button></div></div>';
    A.onScroll();
    $('#estart').onclick = function () {
      view.innerHTML = '<div class="spinner"></div>';
      A.loadAll().then(function (arr) {
        var pool = [];
        arr.forEach(function (d, ti) {
          if (d && d.tests) d.tests.forEach(function (q) { pool.push({ q: q.q, o: q.o, a: q.a, sec: TOPICS[ti].sec.n }); });
        });
        var qs = shuffle(pool).slice(0, 30).map(function (q) {
          var ord = shuffle(q.o.map(function (_, i) { return i; }));
          return { q: q.q, o: ord.map(function (i) { return q.o[i]; }), a: ord.indexOf(q.a), sec: q.sec };
        });
        var ans = new Array(qs.length).fill(-1), cur = 0, secLeft = 40 * 60;
        var tid = setInterval(function () {
          secLeft--; var tm = $('#etm');
          if (tm) { tm.textContent = pad(Math.floor(secLeft / 60)) + ':' + pad(secLeft % 60); if (secLeft < 300) tm.classList.add('low'); }
          if (secLeft <= 0) finish();
        }, 1000);
        function draw() {
          var q = qs[cur];
          view.innerHTML = '<div class="exam-top"><b>Savol ' + (cur + 1) + ' / ' + qs.length + '</b><span class="timer' + (secLeft < 300 ? ' low' : '') + '" id="etm">' + pad(Math.floor(secLeft / 60)) + ':' + pad(secLeft % 60) + '</span></div>' +
            '<div class="qgrid">' + qs.map(function (_, i) { return '<button class="qn' + (i === cur ? ' cur' : ans[i] >= 0 ? ' done' : '') + '" data-i="' + i + '">' + (i + 1) + '</button>'; }).join('') + '</div>' +
            '<div class="q-text">' + rich(q.q) + '</div>' +
            q.o.map(function (o, k) { return '<button class="opt' + (ans[cur] === k ? ' sel' : '') + '" data-k="' + k + '"><span class="let">' + 'ABCD'[k] + '</span><span>' + rich(o) + '</span></button>'; }).join('') +
            '<div class="btn-row"><button class="btn gray" id="epv"' + (cur ? '' : ' disabled') + '>Oldingi</button><button class="btn" id="enx">' + (cur + 1 < qs.length ? 'Keyingi' : 'Yakunlash') + '</button></div>';
          $$('.qn', view).forEach(function (b) { b.onclick = function () { cur = +b.getAttribute('data-i'); draw(); }; });
          $$('.opt', view).forEach(function (b) { b.onclick = function () { ans[cur] = +b.getAttribute('data-k'); draw(); }; });
          $('#epv').onclick = function () { cur--; draw(); };
          $('#enx').onclick = function () { if (cur + 1 < qs.length) { cur++; draw(); } else finish(); };
        }
        function finish() {
          clearInterval(tid);
          var ok = 0, byS = { A: [0, 0], B: [0, 0], C: [0, 0] }, wrong = [];
          qs.forEach(function (q, i) {
            byS[q.sec][1]++;
            if (ans[i] === q.a) { ok++; byS[q.sec][0]++; } else wrong.push(q);
          });
          var p = Math.round(ok / qs.length * 100), g = A.grade(p);
          var ex = get('exams', []); ex.push({ p: p, ok: ok, n: qs.length, g: g[2], at: dstamp(Date.now()) }); put('exams', ex.slice(-15));
          view.innerHTML = '<div class="card result c-' + g[1] + '"><div class="gauge" style="--p:' + p + '"><div><b>' + p + '%</b><span>' + ok + ' / ' + qs.length + '</span></div></div><h2>' + g[0] + '</h2><p class="muted">Baho: ' + g[2] + '</p></div>' +
            '<div class="card">' + A.cardH('chart', 'O‘quv maqsadlari bo‘yicha natija') +
            ['A', 'B', 'C'].map(function (s, si) {
              var sp = byS[s][1] ? Math.round(byS[s][0] / byS[s][1] * 100) : 0;
              return '<div class="sec-res c-' + ['teal', 'purple', 'blue'][si] + '"><b>' + s + ' maqsad</b><div class="bar"><i style="width:' + sp + '%"></i></div><span>' + byS[s][0] + '/' + byS[s][1] + ' (' + sp + '%)</span></div>';
            }).join('') + '<div class="btn-row"><a class="btn tonal" href="#/tests">Testlar sahifasiga</a></div></div>' +
            (wrong.length ? '<div class="sub-h">Xato qilingan savollar</div><div class="list">' + wrong.map(function (q) {
              return '<div class="row noicon" style="cursor:default"><div class="grow"><div class="t">' + rich(q.q) + '</div><div class="s" style="color:var(--green)">✓ ' + rich(q.o[q.a]) + '</div></div></div>';
            }).join('') + '</div>' : '');
        }
        draw();
      });
    };
  };

  /* ======================================================
     CHOP ETILADIGAN BLANKLAR
     ====================================================== */
  R.blank = function () {
    A.setTab('tools'); A.setBar({ back: '#/tools', title: 'Blanklar' });
    var BLANKS = [
      {
        t: '1. Go‘dak rivojlanishi kuzatuv varaqasi (A1)',
        html: '<div class="blank"><h4>1-modul: Inson hayoti davomida rivojlanishi (A1)</h4><h3>GO‘DAKLIK DAVRI KUZATUV VARAQASI (0–2 YOSH)</h3>' +
          '<div class="ln-f"><b>Talaba F.I.Sh.:</b></div><div class="ln-f"><b>Guruh / Sana:</b></div>' +
          '<table><tr><th>Rivojlanish sohasi (PIES)</th><th>Kuzatilgan xulq-atvor / ko‘nikma</th><th>Yosh oralig‘i</th><th>Izoh</th></tr>' +
          '<tr><td><b>Jismoniy (yirik motorika)</b></td><td></td><td></td><td></td></tr>' +
          '<tr><td><b>Jismoniy (mayda motorika)</b></td><td></td><td></td><td></td></tr>' +
          '<tr><td><b>Intellektual (til/idrok)</b></td><td></td><td></td><td></td></tr>' +
          '<tr><td><b>Hissiy (bog‘lanish)</b></td><td></td><td></td><td></td></tr>' +
          '<tr><td><b>Ijtimoiy (muloqot)</b></td><td></td><td></td><td></td></tr></table></div>'
      },
      {
        t: '2. Hayot yo‘li PIES xronologiyasi',
        html: '<div class="blank"><h4>1-modul: Inson hayoti davomida rivojlanishi</h4><h3>OLTI HAYOT BOSQICHI PIES XRONOLOGIYASI</h3>' +
          '<table><tr><th>Hayot bosqichi</th><th>Yosh</th><th>Jismoniy (P)</th><th>Intellektual (I)</th><th>Hissiy (E)</th><th>Ijtimoiy (S)</th></tr>' +
          '<tr><td>Go‘daklik</td><td>0–2</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>Erta bolalik</td><td>3–8</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>O‘smirlik</td><td>9–18</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>Erta kattalik</td><td>19–45</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>O‘rta kattalik</td><td>46–65</td><td></td><td></td><td></td><td></td></tr>' +
          '<tr><td>Keksalik</td><td>65+</td><td></td><td></td><td></td><td></td></tr></table></div>'
      },
      {
        t: '3. Keksalik davri farovonlik va MDT parvarish rejasi (A6 / C4)',
        html: '<div class="blank"><h4>Shaxsga yo‘naltirilgan ko‘p tarmoqli parvarish</h4><h3>SHAXSIY FAROVONLIK VA PARVARISH REJASI</h3>' +
          '<div class="ln-f"><b>Shaxs ismi va yoshi:</b></div><div class="ln-f"><b>Asosiy sog‘liq va parvarish ehtiyojlari:</b></div>' +
          '<table><tr><th>Yo‘nalish</th><th>Joriy holat / qiyinchilik</th><th>Jalb etiladigan mutaxassis (MDT)</th><th>Kutilayotgan natija</th></tr>' +
          '<tr><td>Harakatlanish va jismoniy salomatlik</td><td></td><td></td><td></td></tr>' +
          '<tr><td>Ruhiy va hissiy farovonlik</td><td></td><td></td><td></td></tr>' +
          '<tr><td>Ijtimoiy aloqa va yashash sharoiti</td><td></td><td></td><td></td></tr>' +
          '<tr><td>Ovqatlanish va profilaktika</td><td></td><td></td><td></td></tr></table>' +
          '<div class="ln-f"><b>Shaxsning o‘z fikri va roziligi:</b></div></div>'
      }
    ];
    var cur = 0;
    view.innerHTML = head('Blanklar', 'Chop etish yoki PDF sifatida saqlash uchun') +
      '<div class="chips-wrap"><div class="chips">' + BLANKS.map(function (b, i) { return '<button class="chip" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(b.t) + '</button>'; }).join('') + '</div></div>' +
      '<div id="bprev"></div><div class="btn-row"><button class="btn" id="bpr">' + ic('print') + 'Chop etish / PDF saqlash</button></div>';
    function draw() {
      $$('.chip', view).forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-i') === cur); });
      $('#bprev').innerHTML = BLANKS[cur].html;
    }
    $$('.chip', view).forEach(function (b) { b.onclick = function () { cur = +b.getAttribute('data-i'); draw(); }; });
    $('#bpr').onclick = function () { A.printHtml(BLANKS[cur].html, cur === 1); };
    draw();
    A.onScroll();
  };
};
