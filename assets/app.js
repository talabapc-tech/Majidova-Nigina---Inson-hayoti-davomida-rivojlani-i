/* 1-modul: Inson hayoti davomida rivojlanishi RTR — One UI SPA (internetsiz ishlaydi) */
(function () {
  'use strict';
  var P = window.IHR, M = P.module;
  var view = document.getElementById('view');
  var bar = document.getElementById('toolbar');
  var tbBack = document.getElementById('tbBack');
  var tbTitle = document.getElementById('tbTitle');
  var tbRight = document.getElementById('tbRight');
  var V = '?v=1';

  /* ---------- Yordamchilar ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rich(s) { return esc(s).replace(/&lt;span class=&quot;lat&quot;&gt;/g, '<span class="lat">').replace(/&lt;\/span&gt;/g, '</span>'); }
  function plain(s) { return String(s || '').replace(/<[^>]+>/g, ''); }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function ic(id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + '><use href="#i-' + id + '"/></svg>'; }
  var LS = 'ihr1:';
  function get(k, d) { try { var v = localStorage.getItem(LS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function num(v) { var x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : NaN; }
  function fmt(x, d) { if (!isFinite(x)) return '—'; return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toString().replace('.', ','); }

  /* ---------- Mavzular ---------- */
  var TOPICS = P.topics.map(function (t, i) {
    var sec = P.sections[t[2] - 1];
    return { n: i + 1, id: 'u' + pad(i + 1), title: t[0], type: t[1], sec: sec, color: sec.color, code: t[3], inter: t[4] || [] };
  });
  function isRead(t) { return !!get('read', {})[t.id]; }
  function setRead(t, v) { var r = get('read', {}); if (v) r[t.id] = 1; else delete r[t.id]; put('read', r); }
  function getScore(t) { return get('score', {})[t.id]; }
  function setScore(t, p) { var s = get('score', {}); if (s[t.id] == null || p > s[t.id]) s[t.id] = p; put('score', s); }

  var loading = {};
  function loadBlock(id) {
    window.IHR_T = window.IHR_T || {};
    if (window.IHR_T[id]) return Promise.resolve(window.IHR_T[id]);
    if (loading[id]) return loading[id];
    loading[id] = new Promise(function (res) {
      var s = document.createElement('script');
      s.src = 'assets/topics/' + id + '.js' + V;
      s.onload = function () { res(window.IHR_T[id] || null); };
      s.onerror = function () { delete loading[id]; res(null); };
      document.head.appendChild(s);
    });
    return loading[id];
  }
  function loadAll() { return Promise.all(TOPICS.map(function (t) { return loadBlock(t.id); })); }
  function loadPoster(n) {
    window.IHR_P = window.IHR_P || {};
    var id = 'u' + pad(n);
    if (window.IHR_P[id]) return Promise.resolve(window.IHR_P[id]);
    return new Promise(function (res) {
      var s = document.createElement('script');
      s.src = 'assets/posters/p' + pad(n) + '.js' + V;
      s.onload = function () { res(window.IHR_P[id] || null); };
      s.onerror = function () { res(null); };
      document.head.appendChild(s);
    });
  }

  function applyTheme() { document.documentElement.setAttribute('data-theme', get('theme', 'auto')); }
  applyTheme();

  /* ---------- Toolbar ---------- */
  function setBar(o) {
    o = o || {};
    tbBack.hidden = !o.back;
    if (o.back) tbBack.href = o.back;
    tbTitle.textContent = o.title || '';
    tbRight.innerHTML = o.right || '';
    onScroll();
  }
  function onScroll() {
    var ex = $('.expanded', view);
    var lim = ex ? Math.max(20, ex.offsetHeight - 70) : 10;
    bar.classList.toggle('raised', window.scrollY > lim);
    if (ex) ex.style.opacity = Math.max(0, 1 - window.scrollY / (lim + 40));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  function setTab(name) { $$('.bnav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-tab') === name); }); }

  function route() {
    var h = (location.hash || '#/').slice(2).split('/');
    view.classList.remove('anim'); void view.offsetWidth; view.classList.add('anim');
    window.scrollTo(0, 0);
    closeViewer();
    if (h[0] === 't') return renderTopic(+h[1], h[2] || 'lec');
    if (h[0] === 'tests') return renderTests();
    if (h[0] === 'final') return renderFinal();
    if (h[0] === 'glossary') return renderGlossary();
    if (h[0] === 'profile') return renderProfile();
    if (window.IHR_ROUTES && window.IHR_ROUTES[h[0]]) return window.IHR_ROUTES[h[0]](h.slice(1));
    renderHome();
  }
  window.addEventListener('hashchange', route);

  /* ======================================================
     BOSH SAHIFA
     ====================================================== */
  function stat(v, l, c) { return '<div class="stat ' + (c || '') + '"><b>' + v + '</b><span>' + l + '</span></div>'; }
  function renderHome() {
    setTab('home'); setBar({ title: M.short });
    var readN = TOPICS.filter(isRead).length, pct = Math.round(readN / TOPICS.length * 100);
    var next = TOPICS.filter(function (t) { return !isRead(t); })[0];
    var html = '<div class="expanded center"><h1>' + esc(M.short) + '</h1><p>' + esc(M.subtitle) + '</p></div>';
    html += '<div class="card profile" id="about" role="button" tabindex="0"><div class="avatar">' + esc(M.initials) + '</div><div class="grow"><b>' + esc(M.title) + '</b><div class="muted" style="font-size:14px">' + esc(M.org) + '</div></div>' + ic('info', 'chev') + '</div>';
    html += '<div class="stats">' + stat(M.hours.jami, 'Jami soat', 'c-teal') + stat(M.hours.darslar, 'Darslar', 'c-blue') + stat(M.hours.davomiylik, 'Soat / dars', 'c-purple') + stat(M.hours.maqsadlar, 'O‘quv maqsadi', 'c-green') + '</div>';
    html += '<div class="list"><a class="row" href="#/t/' + (next ? next.n : 1) + '"><div class="gauge sm c-green" style="--p:' + pct + '"><div><b>' + pct + '%</b></div></div><div class="grow"><div class="t">' + readN + ' / ' + TOPICS.length + ' dars o‘rganildi</div><div class="s">' + (next ? 'Davom ettirish: ' + next.n + '-dars' : 'Barcha darslar o‘rganildi') + '</div></div>' + ic('chev', 'chev') + '</a></div>';
    P.sections.forEach(function (s) {
      var ts = TOPICS.filter(function (t) { return t.sec === s; });
      html += '<div class="list c-' + s.color + '"><div class="list-h"><span class="num">' + s.n + '</span><b>' + esc(s.title) + '</b></div>' + ts.map(topicRow).join('') + '</div>';
    });
    html += '<div class="footer">' + esc(M.program) + '<br>' + esc(M.org) + ', ' + esc(M.region) + '<br>' + esc(M.year) + '</div>';
    view.innerHTML = html;
    var ab = $('#about'); ab.onclick = aboutDlg; ab.onkeydown = function (e) { if (e.key === 'Enter') aboutDlg(); };
    onScroll();
  }
  function topicRow(t) {
    return '<a class="row c-' + t.color + '" href="#/t/' + t.n + '"><div class="ico">' + t.n + '</div><div class="grow"><div class="t">' + esc(t.title) + '</div><div class="s"><span class="badge ' + t.sec.n + '">' + esc(t.code) + '</span>' + esc(t.type) + ' · 3 soat' + (t.inter.length ? ' · interaktiv mashq' : '') + '</div></div>' +
      (isRead(t) ? '<span class="ok-dot">' + ic('check') + '</span>' : ic('chev', 'chev')) + '</a>';
  }
  function aboutDlg() {
    openDlg('<h2>Resurs haqida</h2><div class="list" style="background:var(--card2)">' +
      kv('Modul', M.title) + kv('Dastur', M.program) + kv('Hajmi', M.hours.jami + ' soat (' + M.hours.darslar + ' dars × ' + M.hours.davomiylik + ' soat)') +
      kv('Muallif', M.author) + kv('Muassasa', M.org + ', ' + M.region) + kv('O‘quv yili', M.year) + '</div>' +
      '<p class="muted" style="font-size:14px">Shartli belgilar: <b>IS</b> — mustaqil o‘rganish, <b>C</b> — o‘qituvchi boshchiligidagi sinf mashg‘uloti, <b>GS</b> — mehmon ma’ruzachi, <b>PSA</b> — Pearson topshirig‘i. Resurs internetsiz ishlaydi.</p>' +
      '<div class="btn-row"><button class="btn tonal" data-close>Yopish</button></div>');
  }
  function kv(k, v) { return '<div class="row noicon" style="cursor:default;min-height:0"><div class="grow"><div class="s" style="margin:0 0 2px">' + esc(k) + '</div><div class="t">' + esc(v) + '</div></div></div>'; }

  /* ======================================================
     MAVZU SAHIFASI
     ====================================================== */
  var TABS = [['lec', 'Ma’ruza'], ['pos', 'Plakat'], ['sch', 'Sxema'], ['test', 'Test'], ['glo', 'Lug‘at'], ['rev', 'Savollar'], ['prac', 'Mashq'], ['crit', 'Baholash']];
  function renderTopic(n, tab) {
    var t = TOPICS[n - 1];
    if (!t) { location.hash = '#/'; return; }
    setTab('home'); setBar({ back: '#/', title: n + '-dars' });
    view.innerHTML = '<div class="c-' + t.color + '"><div class="expanded long"><div class="kicker">' + n + '-dars <span class="badge ' + t.sec.n + '">' + esc(t.code) + '</span> ' + esc(t.type) + ' · 3 soat</div><h1>' + esc(t.title) + '</h1></div>' +
      '<div class="chips-wrap"><div class="chips" id="tchips"></div></div><div id="tabc"><div class="spinner"></div></div>' +
      '<div class="sub-h">Boshqa darslar</div><div class="list">' + (n > 1 ? pagerRow(TOPICS[n - 2], 'Oldingi') : '') + (n < TOPICS.length ? pagerRow(TOPICS[n], 'Keyingi') : '') + '</div></div>';
    onScroll();
    Promise.all([loadBlock(t.id), loadPoster(t.n)]).then(function (r) {
      var d = r[0], poster = r[1];
      var el = $('#tabc'); if (!el) return;
      if (!d) { el.innerHTML = '<div class="empty">Dars materiallari topilmadi.</div>'; $('#tchips').innerHTML = ''; return; }
      var tabs = TABS.filter(function (x) {
        if (x[0] === 'pos') return !!poster;
        if (x[0] === 'sch') return d.schemes && d.schemes.length;
        if (x[0] === 'prac') return t.inter.length || (d.cases && d.cases.length);
        if (x[0] === 'crit') return d.criteria && d.criteria.length;
        return true;
      });
      if (!tabs.some(function (x) { return x[0] === tab; })) tab = 'lec';
      var chips = $('#tchips');
      chips.innerHTML = tabs.map(function (x) { return '<button class="chip" data-tab="' + x[0] + '" aria-pressed="' + (x[0] === tab) + '">' + x[1] + '</button>'; }).join('');
      function show(name) {
        $$('.chip', chips).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tab') === name); });
        var on = $('.chip[aria-pressed="true"]', chips); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' });
        history.replaceState(null, '', '#/t/' + n + '/' + name);
        ({ lec: tabLecture, pos: function (e, tt) { tabPoster(e, tt, poster); }, sch: tabSchemes, test: tabTest, glo: tabGlossary, rev: tabReview, prac: tabPractice, crit: tabCriteria })[name](el, t, d);
        var top = $('.chips-wrap').offsetTop - 56;
        if (window.scrollY > top) window.scrollTo(0, top);
      }
      $$('.chip', chips).forEach(function (b) { b.onclick = function () { show(b.getAttribute('data-tab')); }; });
      show(tab);
    });
  }
  function pagerRow(t, label) { return '<a class="row c-' + t.color + '" href="#/t/' + t.n + '"><div class="ico">' + t.n + '</div><div class="grow"><div class="s" style="margin:0">' + label + '</div><div class="t">' + esc(t.title) + '</div></div>' + ic('chev', 'chev') + '</a>'; }
  function cardH(icon, title) { return '<h3><span class="dot">' + ic(icon) + '</span>' + title + '</h3>'; }

  function tabPoster(el, t, p) {
    el.innerHTML = '<div class="scheme poster"><h3>' + rich(p.t) + '</h3><div class="svgbox" id="pbox" role="button" tabindex="0" aria-label="Kattalashtirish">' + p.svg + '</div></div>' +
      '<div class="btn-row"><button class="btn tonal" id="pPng">' + ic('download') + 'PNG yuklab olish</button><button class="btn tonal" id="pPrint">' + ic('print') + 'Chop etish</button></div>' +
      '<p class="muted" style="font-size:13px;margin:10px 8px 0">Plakatni kattalashtirish uchun ustiga bosing. Chop etib, sinfda devorga osish mumkin.</p>';
    $('#pbox', el).onclick = function () { openViewer(p.svg, plain(p.t), true); };
    $('#pPng', el).onclick = function () { svgPng($('#pbox svg', el), plain(p.t)); };
    $('#pPrint', el).onclick = function () { printHtml(p.svg, false); };
  }

  function tabLecture(el, t, d) {
    var h = '<div class="card">' + cardH('star', 'Mashg‘ulot maqsadi') + '<p>' + rich(d.goal) + '</p></div>';
    if (d.plan) h += '<div class="card">' + cardH('doc', 'Dars rejasi') + '<ol>' + d.plan.map(function (p) { return '<li>' + rich(p) + '</li>'; }).join('') + '</ol></div>';
    if (d.know) h += '<div class="card">' + cardH('check', 'Talaba bilishi kerak') + '<ul>' + d.know.map(function (p) { return '<li>' + rich(p) + '</li>'; }).join('') + '</ul></div>';
    if (d.keywords) h += '<div class="card">' + cardH('abc', 'Kalit so‘zlar') + '<div class="tags">' + d.keywords.map(function (k) { return '<span class="tag">' + rich(k) + '</span>'; }).join('') + '</div></div>';
    (d.lecture || []).forEach(function (s) { h += '<article class="lec"><h2>' + rich(s.h) + '</h2>' + s.html + '</article>'; });
    if (d.activities && d.activities.length) h += '<div class="card c-purple">' + cardH('stages', 'Tavsiya etilgan dars faoliyatlari') + '<ul>' + d.activities.map(function (a) { return '<li>' + rich(a) + '</li>'; }).join('') + '</ul></div>';
    if (d.selfwork) h += '<div class="card c-green">' + cardH('person', 'Mustaqil ish') + '<p>' + rich(d.selfwork) + '</p></div>';
    var done = isRead(t);
    h += '<div class="btn-row"><button class="btn ' + (done ? 'gray' : 'green') + '" id="readBtn">' + (done ? '✓ O‘rganilgan (bekor qilish)' : 'O‘qib chiqdim') + '</button></div>';
    h += '<div class="btn-row"><button class="btn tonal" id="toTest">Bilimni sinash: test</button></div>';
    h += '<div class="card c-blue" style="margin-top:14px">' + cardH('download', 'Yuklab olish (dars uchun)') + '<p class="muted" style="font-size:14px">Ma’ruza matni va taqdimot fayllarini qurilmaga saqlang.</p><div class="btn-row"><a class="btn tonal" href="assets/docs/' + t.id + '.docx" download>Word: ma’ruza</a><a class="btn tonal" href="assets/docs/' + t.id + '.pptx" download>PowerPoint</a></div></div>';
    el.innerHTML = h;
    $('#readBtn').onclick = function () { setRead(t, !isRead(t)); tabLecture(el, t, d); };
    $('#toTest').onclick = function () { $('.chip[data-tab="test"]').click(); };
  }

  function tabSchemes(el, t, d) {
    el.innerHTML = d.schemes.map(function (s, i) {
      return '<div class="scheme"><h3>' + rich(s.t) + '</h3><div class="svgbox" data-i="' + i + '" role="button" tabindex="0" aria-label="Kattalashtirish">' + s.svg + '</div></div>';
    }).join('') + '<p class="muted" style="font-size:13px;margin:0 8px">Sxemani kattalashtirish uchun ustiga bosing.</p>';
    $$('.svgbox', el).forEach(function (b) { b.onclick = function () { var s = d.schemes[+b.getAttribute('data-i')]; openViewer(s.svg, plain(s.t)); }; });
  }

  /* ---- Test ---- */
  function prepQs(list, limit) {
    return shuffle(list).slice(0, limit || list.length).map(function (q) {
      var order = shuffle(q.o.map(function (_, i) { return i; }));
      return { q: q.q, o: order.map(function (i) { return q.o[i]; }), a: order.indexOf(q.a) };
    });
  }
  function tabTest(el, t, d) {
    var all = d.tests || [], best = getScore(t);
    el.innerHTML = '<div class="card result"><div class="gauge" style="--p:' + (best || 0) + '"><div><b>' + (best != null ? best + '%' : '—') + '</b><span>eng yaxshi natija</span></div></div>' +
      '<p class="muted">' + all.length + ' ta savol · javob variantlari har safar aralashtiriladi</p><div class="btn-row"><button class="btn" id="startQ">Testni boshlash</button></div></div>';
    $('#startQ').onclick = function () { runQuiz(el, function () { return prepQs(all); }, function (p) { setScore(t, p); }); };
  }
  function grade(p) { return p >= 86 ? ['A’lo (Distinction)', 'green', 5] : p >= 71 ? ['Yaxshi (Merit)', 'blue', 4] : p >= 56 ? ['Qoniqarli (Pass)', 'orange', 3] : ['Mavzuni qayta o‘rganing', 'red', 2]; }
  function runQuiz(el, make, onDone) {
    var qs = make(), i = 0, right = 0, wrong = [];
    function show() {
      if (i >= qs.length) return finish();
      var q = qs[i];
      el.innerHTML = '<div class="q-meta"><span>Savol ' + (i + 1) + ' / ' + qs.length + '</span><span>To‘g‘ri: ' + right + '</span></div><div class="q-bar"><i style="width:' + (i / qs.length * 100) + '%"></i></div>' +
        '<div class="q-text">' + rich(q.q) + '</div>' + q.o.map(function (o, k) { return '<button class="opt" data-k="' + k + '"><span class="let">' + 'ABCD'[k] + '</span><span>' + rich(o) + '</span></button>'; }).join('') + '<div id="qnext"></div>';
      $$('.opt', el).forEach(function (b) {
        b.onclick = function () {
          var k = +b.getAttribute('data-k');
          if (k === q.a) right++; else wrong.push(q);
          $$('.opt', el).forEach(function (x) { x.disabled = true; var kk = +x.getAttribute('data-k'); if (kk === q.a) x.classList.add('ok'); else if (kk === k) x.classList.add('bad'); });
          $('#qnext', el).innerHTML = '<div class="btn-row"><button class="btn">' + (i + 1 < qs.length ? 'Keyingi savol' : 'Natijani ko‘rish') + '</button></div>';
          $('#qnext .btn', el).onclick = function () { i++; show(); };
        };
      });
    }
    function finish() {
      var p = Math.round(right / qs.length * 100), g = grade(p);
      if (onDone) onDone(p, wrong, qs);
      el.innerHTML = '<div class="card result c-' + g[1] + '"><div class="gauge" style="--p:' + p + '"><div><b>' + p + '%</b><span>' + right + ' / ' + qs.length + '</span></div></div><h2>' + g[0] + '</h2><p class="muted">Taxminiy baho: ' + g[2] + '</p>' +
        '<div class="btn-row"><button class="btn" id="again">Qayta topshirish</button></div></div>' +
        (wrong.length ? '<div class="sub-h">Xatolar ustida ishlash</div><div class="list">' + wrong.map(function (q) {
          return '<div class="row noicon" style="cursor:default"><div class="grow"><div class="t">' + rich(q.q) + '</div><div class="s" style="color:var(--green)">✓ ' + rich(q.o[q.a]) + '</div></div></div>';
        }).join('') + '</div>' : '');
      $('#again', el).onclick = function () { runQuiz(el, make, onDone); };
    }
    show();
  }

  /* ---- Lug'at ---- */
  function uzNorm(q) { return String(q || '').toLowerCase().replace(/[‘’ʻʼ`]/g, "'"); }
  function uzCmp(a, b) { return uzNorm(plain(a.t)).localeCompare(uzNorm(plain(b.t))); }
  function termRow(g) {
    return '<div class="row noicon term" style="cursor:default"><div class="grow"><b>' + rich(g.t) + (g.l ? ' <span class="lat" style="font-weight:400">(' + esc(plain(g.l)) + ')</span>' : '') + '</b><span>' + rich(g.d) + '</span>' + (g.src ? '<span style="display:block;font-size:12px;color:var(--text3);margin-top:2px">' + esc(g.src) + '</span>' : '') + '</div></div>';
  }
  function tabGlossary(el, t, d) {
    var gl = (d.glossary || []).slice().sort(uzCmp);
    el.innerHTML = '<div class="btn-row" style="margin:0 0 14px"><button class="btn tonal sm" id="fc">' + ic('flip') + 'Kartochkalar</button></div><div class="list">' + gl.map(termRow).join('') + '</div>';
    $('#fc').onclick = function () { flashcards(el, gl, function () { tabGlossary(el, t, d); }); };
  }
  function flashcards(el, list, back) {
    var arr = shuffle(list), i = 0;
    function show() {
      var g = arr[i];
      el.innerHTML = '<div class="q-meta"><span>Kartochka ' + (i + 1) + ' / ' + arr.length + '</span><span>Ag‘darish uchun bosing</span></div>' +
        '<div class="flash" id="fl"><div class="flash-in"><div class="flash-face front">' + rich(g.t) + '<small>Ta’rifini eslang…</small></div><div class="flash-face back">' + rich(g.d) + '</div></div></div>' +
        '<div class="btn-row"><button class="btn gray" id="pv"' + (i ? '' : ' disabled') + '>Oldingi</button><button class="btn" id="nx">' + (i + 1 < arr.length ? 'Keyingi' : 'Tugatish') + '</button></div>' +
        '<div class="btn-row"><button class="btn tonal" id="ex">Ro‘yxatga qaytish</button></div>';
      $('#fl', el).onclick = function () { this.classList.toggle('flipped'); };
      $('#pv', el).onclick = function () { i--; show(); };
      $('#nx', el).onclick = function () { if (i + 1 < arr.length) { i++; show(); } else back(); };
      $('#ex', el).onclick = back;
    }
    show();
  }

  function tabReview(el, t, d) {
    var h = '<div class="list">' + (d.review || []).map(function (q, k) {
      return '<div class="row" style="cursor:default"><div class="ico">' + (k + 1) + '</div><div class="grow"><div class="t">' + rich(q) + '</div></div></div>';
    }).join('') + '</div>';
    if (d.selfwork) h += '<div class="card c-green">' + cardH('person', 'Mustaqil ish topshirig‘i') + '<p>' + rich(d.selfwork) + '</p></div>';
    el.innerHTML = h;
  }

  function tabCriteria(el, t, d) {
    var col = { D: 'green', 5: 'green', M: 'blue', 4: 'blue', P: 'orange', 3: 'orange', 2: 'red' };
    el.innerHTML = '<div class="card">' + cardH('star', 'Baholash mezonlari (Pearson BTEC)') + d.criteria.map(function (c) {
      var k = String(c[0]).trim()[0];
      return '<div class="crit c-' + (col[k] || 'teal') + '"><div class="g">' + esc(k) + '</div><div><b>' + esc(c[0]) + '</b><p>' + rich(c[1]) + '</p></div></div>';
    }).join('') + '</div>';
  }

  function tabPractice(el, t, d) {
    el.innerHTML = '';
    t.inter.forEach(function (w) { if (WIDGETS[w]) { var box = document.createElement('div'); el.appendChild(box); WIDGETS[w](box); } });
    if (d.cases && d.cases.length) { var box = document.createElement('div'); el.appendChild(box); casesWidget(box, d.cases); }
  }
  function casesWidget(el, cases) {
    el.innerHTML = '<div class="h2">Vaziyatli masalalar (Case-study)</div>' + cases.map(function (c, ci) {
      return '<div class="card" data-c="' + ci + '">' + cardH('person', rich(c.title)) + '<p>' + rich(c.situation) + '</p><p><b>' + rich(c.question) + '</b></p>' +
        c.options.map(function (o, k) { return '<button class="case-opt" data-k="' + k + '">' + rich(o) + '</button>'; }).join('') + '<div class="ex"></div></div>';
    }).join('');
    $$('[data-c]', el).forEach(function (card) {
      var c = cases[+card.getAttribute('data-c')];
      $$('.case-opt', card).forEach(function (b) {
        b.onclick = function () {
          if (card.classList.contains('answered')) return;
          card.classList.add('answered');
          var k = +b.getAttribute('data-k');
          $$('.case-opt', card).forEach(function (x) { var kk = +x.getAttribute('data-k'); if (kk === c.best) x.classList.add('ok'); else if (kk === k) x.classList.add('bad'); });
          $('.ex', card).innerHTML = '<div class="explain"><b>' + (k === c.best ? '✓ To‘g‘ri. ' : 'Eng to‘g‘ri javob belgilandi. ') + '</b>' + rich(c.explain) + '</div>';
        };
      });
    });
  }

  /* ======================================================
     MAVZU ICHIDAGI INTERAKTIV MASHQLAR
     ====================================================== */
  function orderTask(el, o) {
    var items = o.items.map(function (x, i) { return { i: i, x: x }; }), next = 0, mistakes = 0;
    el.innerHTML = '<div class="card">' + cardH(o.icon || 'shuffle', esc(o.title)) + '<p class="muted" style="font-size:14px">' + o.intro + '</p><div class="ord"></div><div class="ores"></div>' +
      '<div class="btn-row"><button class="btn tonal sm orst">Qaytadan</button></div></div>';
    var box = $('.ord', el);
    function draw() {
      next = 0; mistakes = 0; $('.ores', el).innerHTML = '';
      box.innerHTML = shuffle(items).map(function (it) { return '<button class="pick" data-i="' + it.i + '">' + o.render(it.x) + '</button>'; }).join('');
      $$('.pick', box).forEach(function (b) {
        b.onclick = function () {
          if (b.classList.contains('ok')) return;
          var i = +b.getAttribute('data-i');
          if (i === next) {
            b.classList.add('ok'); b.innerHTML = '<span class="n">' + (next + 1) + '</span>' + b.innerHTML; next++;
            if (next === items.length) $('.ores', el).innerHTML = '<div class="explain"><b>' + (mistakes ? 'Bajarildi, xatolar: ' + mistakes + '.' : '✓ Xatosiz bajarildi!') + '</b> ' + (o.done || '') + '</div>';
          } else { mistakes++; b.classList.add('bad'); setTimeout(function () { b.classList.remove('bad'); }, 550); }
        };
      });
    }
    $('.orst', el).onclick = draw;
    draw();
  }

  function matchTask(el, o) {
    var pairs = o.pairs, leftSel = null, done = 0;
    el.innerHTML = '<div class="card">' + cardH(o.icon || 'shuffle', esc(o.title)) + '<p class="muted" style="font-size:14px">' + o.intro + '</p><div class="match"><div class="ml"></div><div class="mr"></div></div><div class="mres"></div>' +
      '<div class="btn-row"><button class="btn tonal sm mrst">Qaytadan</button></div></div>';
    function draw() {
      leftSel = null; done = 0; $('.mres', el).innerHTML = '';
      var L = shuffle(pairs.map(function (p, i) { return { i: i, t: p[0] }; }));
      var R = shuffle(pairs.map(function (p, i) { return { i: i, t: p[1] }; }));
      $('.ml', el).innerHTML = L.map(function (x) { return '<button class="pick" data-i="' + x.i + '">' + esc(x.t) + '</button>'; }).join('');
      $('.mr', el).innerHTML = R.map(function (x) { return '<button class="pick" data-i="' + x.i + '">' + esc(x.t) + '</button>'; }).join('');
      $$('.ml .pick', el).forEach(function (b) {
        b.onclick = function () {
          if (b.classList.contains('done')) return;
          $$('.ml .pick', el).forEach(function (x) { x.classList.remove('sel'); });
          b.classList.add('sel'); leftSel = b;
        };
      });
      $$('.mr .pick', el).forEach(function (b) {
        b.onclick = function () {
          if (!leftSel || b.classList.contains('done')) return;
          if (leftSel.getAttribute('data-i') === b.getAttribute('data-i')) {
            leftSel.classList.remove('sel'); leftSel.classList.add('ok', 'done'); b.classList.add('ok', 'done');
            leftSel = null; done++;
            if (done === pairs.length) $('.mres', el).innerHTML = '<div class="explain"><b>✓ Barcha juftliklar to‘g‘ri topildi!</b> ' + (o.done || '') + '</div>';
          } else {
            b.classList.add('bad'); setTimeout(function () { b.classList.remove('bad'); }, 500);
          }
        };
      });
    }
    $('.mrst', el).onclick = draw;
    draw();
  }

  var WIDGETS = {
    pies_order: function (el) {
      orderTask(el, {
        title: 'Olti hayot bosqichini tartib bilan tering',
        intro: 'Inson hayotining 6 bosqichini tug‘ilishdan keksalikkacha ketma-ketlikda bosing:',
        items: ['Go‘daklik (0–2 yosh)', 'Erta bolalik (3–8 yosh)', 'O‘smirlik (9–18 yosh)', 'Erta kattalik (19–45 yosh)', 'O‘rta kattalik (46–65 yosh)', 'Keksalik (65+ yosh)'],
        render: function (x) { return '<b>' + esc(x) + '</b>'; },
        done: 'Har bir bosqichda PIES (jismoniy, intellektual, hissiy, ijtimoiy) rivojlanish o‘ziga xos kechadi.'
      });
    },
    milestones: function (el) {
      matchTask(el, {
        title: 'Go‘daklik ko‘rsatkichlarini yoshga moslashtiring',
        intro: 'Chapdan ko‘rsatkichni, o‘ngdan mos yosh oralig‘ini tanlang:',
        pairs: [
          ['Boshini tik tutadi, ijtimoiy tabassum', '2–3 oy'],
          ['Yordamsiz mustaqil o‘tiradi', '6–8 oy'],
          ['Ilk ma’noli so‘zlar va birinchi qadamlar', '12 oy'],
          ['2 so‘zli iboralar, yugurish va zina chiqish', '18–24 oy']
        ],
        done: 'Yirik va mayda motorika ko‘rsatkichlari go‘dak rivojlanishini baholashda asosiy mezon hisoblanadi.'
      });
    },
    attachment: function (el) {
      matchTask(el, {
        title: 'Ainsworth «Notanish vaziyat» bog‘lanish turlari',
        intro: 'Bog‘lanish turini bolaning xulq-atvori bilan moslashtiring:',
        pairs: [
          ['Ishonchli bog‘lanish', 'Ona ketganda xavotirlanadi, qaytganda tez tinchlanadi'],
          ['Ishonchsiz-qochuvchi', 'Ona ketishi va qaytishiga deyarli befarq qoladi'],
          ['Ishonchsiz-qarshilikli', 'Ona ketganda qattiq yig‘laydi, qaytganda ham tez tinchlanmaydi']
        ],
        done: 'Ishonchli bog‘lanish kelajakdagi hissiy barqarorlik va ijtimoiy munosabatlar poydevoridir.'
      });
    },
    play_match: function (el) {
      matchTask(el, {
        title: 'Erta bolalikda o‘yin turlari',
        intro: 'O‘yin turini tavsifi bilan juftlang:',
        pairs: [
          ['Yakka o‘yin (0–2 yosh)', 'Bola boshqalarsiz o‘zi mustaqil o‘ynaydi'],
          ['Parallel o‘yin (2–3 yosh)', 'Boshqa bola yonida o‘ynaydi, lekin o‘zaro muloqot qilmaydi'],
          ['Hamkorlikdagi o‘yin (3–8 yosh)', 'Umumiy qoida va rollar asosida birgalikda o‘ynaydi']
        ],
        done: 'O‘yin erta bolalikda til, fikrlash, empatiya va ijtimoiy ko‘nikmalarni rivojlantiradi.'
      });
    },
    factors_sort: function (el) {
      matchTask(el, {
        title: 'Rivojlanish omillarini guruhlang',
        intro: 'Har bir misolni tegishli omil guruhiga moslashtiring:',
        pairs: [
          ['O‘roqsimon hujayrali kamqonlik', 'Genetik (biologik) omil'],
          ['Chekish va uyqu yetishmasligi', 'Turmush tarzi omili'],
          ['Havo ifloslanishi va zax uy-joy', 'Atrof-muhit omili'],
          ['Kam daromad va tibbiy xizmatga to‘siq', 'Ijtimoiy-iqtisodiy omil']
        ],
        done: 'Ko‘pincha bir nechta omillar o‘zaro ta’sirlashib inson salomatligini belgilaydi.'
      });
    },
    health_calc: function (el) {
      el.innerHTML = '<div class="card">' + cardH('calc', 'Tezkor BMI (TVI) kalkulyatori') +
        '<div class="grid2"><div class="field"><label>Vazn (kg)</label><input id="hw" type="number" value="68" min="20" max="250"></div><div class="field"><label>Bo‘y (sm)</label><input id="hh" type="number" value="170" min="100" max="230"></div></div>' +
        '<div class="result-box" id="hres"></div></div>';
      function calc() {
        var w = num($('#hw', el).value), h = num($('#hh', el).value) / 100;
        if (!w || !h) return;
        var bmi = w / (h * h);
        var cat = bmi < 18.5 ? 'Vazn yetishmovchiligi' : bmi < 25 ? 'Me’yoriy vazn' : bmi < 30 ? 'Ortiqcha vazn' : 'Semizlik';
        $('#hres', el).innerHTML = '<b>' + fmt(bmi, 1) + ' kg/m²</b><small>' + cat + ' · JSST me’yori: 18,5–24,9 kg/m²</small>';
      }
      $('#hw', el).oninput = $('#hh', el).oninput = calc; calc();
    },
    cond_match: function (el) {
      matchTask(el, {
        title: 'Sog‘liq holatlarini hayot bosqichiga bog‘lang',
        intro: 'Sog‘liq holatini eng ko‘p uchraydigan bosqich bilan juftlang:',
        pairs: [
          ['Bolalik infeksiyalari (qizamiq, suvchechak)', 'Go‘daklik va erta bolalik'],
          ['Kiberbulling va xavotir buzilishlari', 'O‘smirlik'],
          ['Kasbiy charchash va gipertoniya boshlanishi', 'O‘rta kattalik'],
          ['Osteoporoz va demensiya', 'Keksalik']
        ],
        done: 'Yoshga xos xavflarni bilish erta profilaktika va skriningni rejalashtirishga yordam beradi.'
      });
    },
    roles_match: function (el) {
      matchTask(el, {
        title: 'Mutaxassislar va ularning asosiy rollari',
        intro: 'Har bir mutaxassisni asosiy vazifasi bilan moslashtiring:',
        pairs: [
          ['Hamshira', 'Bemor ahvolini kuzatish, parvarish va muolajalar'],
          ['Fizioterapevt', 'Harakatlanish va tayanch-harakat tizimini tiklash'],
          ['Ijtimoiy ishchi', 'Ijtimoiy himoya, uy-joy va oilaviy qo‘llab-quvvatlash'],
          ['Dietolog', 'Sog‘lom va davolovchi ovqatlanish rejasini tuzish']
        ],
        done: 'Ko‘p tarmoqli jamoa (MDT) bemorning barcha ehtiyojlarini yaxlit qondiradi.'
      });
    }
  };

  /* ======================================================
     TESTLAR, YAKUNIY TEST, LUG'AT, NATIJALAR
     ====================================================== */
  function renderTests() {
    setTab('tests'); setBar({ title: 'Testlar' });
    var scores = get('score', {}), vals = Object.keys(scores).map(function (k) { return scores[k]; });
    var avg = vals.length ? Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length) : 0;
    var h = '<div class="expanded"><h1>Testlar</h1><p>Mavzu testlari, yakuniy sinov va imtihon</p></div>';
    h += '<div class="stats">' + stat(vals.length + '/' + TOPICS.length, 'Topshirilgan', 'c-teal') + stat(vals.length ? avg + '%' : '—', 'O‘rtacha ball', 'c-green') + stat(30, 'Imtihon savoli', 'c-purple') + stat('40 d', 'Vaqt', 'c-orange') + '</div>';
    h += '<div class="list"><a class="row c-teal" href="#/final"><div class="ico">' + ic('shuffle') + '</div><div class="grow"><div class="t">Yakuniy aralash test</div><div class="s">Barcha 20 darsdan tasodifiy 30 savol</div></div>' + ic('chev', 'chev') + '</a>' +
      '<a class="row c-purple" href="#/exam"><div class="ico">' + ic('clock') + '</div><div class="grow"><div class="t">Imtihon rejimi</div><div class="s">30 savol, 40 daqiqa, A/B/C bo‘limlar tahlili</div></div>' + ic('chev', 'chev') + '</a></div>';
    h += '<div class="sub-h">Darslar bo‘yicha testlar</div><div class="list">' + TOPICS.map(function (t) {
      var sc = getScore(t);
      return '<a class="row c-' + t.color + '" href="#/t/' + t.n + '/test"><div class="ico">' + t.n + '</div><div class="grow"><div class="t">' + esc(t.title) + '</div><div class="s">' + esc(t.code) + '</div></div><span class="val">' + (sc != null ? sc + '%' : '—') + '</span>' + ic('chev', 'chev') + '</a>';
    }).join('') + '</div>';
    view.innerHTML = h;
    onScroll();
  }

  function renderFinal() {
    setTab('tests'); setBar({ back: '#/tests', title: 'Yakuniy test' });
    view.innerHTML = '<div class="expanded"><h1>Yakuniy test</h1><p>Barcha darslardan 30 ta tasodifiy savol</p></div><div id="fbox"><div class="spinner"></div></div>';
    onScroll();
    loadAll().then(function (arr) {
      var pool = [];
      arr.forEach(function (d) { if (d && d.tests) pool = pool.concat(d.tests); });
      var el = $('#fbox'); if (!el) return;
      runQuiz(el, function () { return prepQs(pool, 30); }, function (p) {
        var b = get('finalBest', 0); if (p > b) put('finalBest', p);
      });
    });
  }

  function renderGlossary() {
    setTab('tools'); setBar({ back: '#/tools', title: 'Lug‘at' });
    view.innerHTML = '<div class="expanded"><h1>Lug‘at</h1><p id="gcnt">Yuklanmoqda…</p></div><div id="gbox"><div class="spinner"></div></div>';
    onScroll();
    loadAll().then(function (arr) {
      var seen = {}, all = [];
      arr.forEach(function (d, idx) {
        if (!d || !d.glossary) return;
        d.glossary.forEach(function (g) {
          var k = uzNorm(g.t);
          if (!seen[k]) { seen[k] = 1; all.push({ t: g.t, l: g.l, d: g.d, src: (idx + 1) + '-dars' }); }
        });
      });
      all.sort(uzCmp);
      var cnt = $('#gcnt'); if (cnt) cnt.textContent = all.length + ' ta atama · qidiruv va kartochkalar';
      var el = $('#gbox'); if (!el) return;
      function drawList() {
        el.innerHTML = '<label class="search">' + ic('search') + '<input id="gq" type="search" placeholder="Atama yoki ta’rif qidirish…" autocomplete="off"></label>' +
          '<div class="btn-row" style="margin:0 0 14px"><button class="btn tonal sm" id="gfc">' + ic('flip') + 'Kartochkalar (' + all.length + ')</button></div><div id="glist"></div>';
        function filt() {
          var q = uzNorm($('#gq', el).value.trim());
          var res = q ? all.filter(function (g) { return uzNorm(g.t + ' ' + (g.l || '') + ' ' + g.d).indexOf(q) >= 0; }) : all;
          $('#glist', el).innerHTML = res.length ? '<div class="list">' + res.map(termRow).join('') + '</div>' : '<div class="empty">Hech narsa topilmadi.</div>';
        }
        $('#gq', el).oninput = filt;
        $('#gfc', el).onclick = function () { flashcards(el, all, drawList); };
        filt();
      }
      drawList();
    });
  }

  function renderProfile() {
    setTab('profile'); setBar({ title: 'Natijalar' });
    var readN = TOPICS.filter(isRead).length, pct = Math.round(readN / TOPICS.length * 100);
    var scores = get('score', {}), vals = Object.keys(scores).map(function (k) { return scores[k]; });
    var avg = vals.length ? Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length) : 0;
    var exams = get('exams', []), theme = get('theme', 'auto');
    var h = '<div class="expanded"><h1>Natijalar</h1><p>O‘zlashtirish ko‘rsatkichlari va sozlamalar</p></div>';
    h += '<div class="card result c-teal"><div class="gauge" style="--p:' + pct + '"><div><b>' + pct + '%</b><span>' + readN + ' / ' + TOPICS.length + ' dars</span></div></div><h2>O‘zlashtirish</h2><p class="muted">O‘rtacha test natijasi: ' + (vals.length ? avg + '%' : 'hali yo‘q') + '</p></div>';
    h += '<div class="card">' + cardH('star', 'Ko‘rinish rejimi') + '<div class="btn-row">' +
      [['auto', 'Avto'], ['light', 'Yorug‘'], ['dark', 'Qorong‘i']].map(function (x) {
        return '<button class="btn sm ' + (theme === x[0] ? '' : 'tonal') + '" data-th="' + x[0] + '">' + x[1] + '</button>';
      }).join('') + '</div></div>';
    if (exams.length) {
      h += '<div class="sub-h">Imtihon tarixi</div><div class="list">' + exams.slice(-5).reverse().map(function (e) {
        return '<div class="row noicon" style="cursor:default"><div class="grow"><div class="t">' + e.p + '% (' + e.ok + '/' + e.n + ') · Baho: ' + e.g + '</div><div class="s">' + esc(e.at) + '</div></div></div>';
      }).join('') + '</div>';
    }
    h += '<div class="list"><button class="row c-red" id="rstAll"><div class="ico">' + ic('x') + '</div><div class="grow"><div class="t">Barcha natijalarni tozalash</div><div class="s">O‘qilgan darslar va test ballari nolga tushadi</div></div></button></div>';
    view.innerHTML = h;
    $$('[data-th]', view).forEach(function (b) { b.onclick = function () { put('theme', b.getAttribute('data-th')); applyTheme(); renderProfile(); }; });
    $('#rstAll').onclick = function () { if (confirm('Barcha saqlangan natijalarni o‘chirasizmi?')) { ['read', 'score', 'exams', 'finalBest'].forEach(function (k) { localStorage.removeItem(LS + k); }); renderProfile(); } };
    onScroll();
  }

  /* ======================================================
     KO'RISH OYNASI, PNG EKSPORT, CHOP ETISH, DIALOG
     ====================================================== */
  var viewer = $('#viewer'), vScroll = $('#viewerScroll'), vTitle = $('#viewerTitle'), vPng = $('#vPng'), vPrint = $('#vPrint');
  function openViewer(svg, title, isPoster) {
    vTitle.textContent = title || '';
    vScroll.innerHTML = svg;
    vPng.hidden = !isPoster; vPrint.hidden = !isPoster;
    vPng.onclick = function () { svgPng($('svg', vScroll), title); };
    vPrint.onclick = function () { printHtml(svg, false); };
    viewer.hidden = false;
  }
  function closeViewer() { viewer.hidden = true; vScroll.innerHTML = ''; }
  $('#viewerClose').onclick = closeViewer;

  function inlineSvgCss(svg) {
    var cs = getComputedStyle(document.documentElement);
    function cv(v) { return cs.getPropertyValue(v).trim(); }
    var css = '.pbg{fill:' + cv('--card2') + '}.hd{fill:' + cv('--accent') + '}.big{fill:#fff;font:700 32px sans-serif}.sub{fill:#fff;font:16px sans-serif;opacity:.92}.tw{fill:#fff;font:700 15px sans-serif}.tws{fill:#fff;font:13px sans-serif}.num{fill:#fff;font:700 18px sans-serif}' +
      '.t{fill:' + cv('--text') + ';font:15px sans-serif}.th{fill:' + cv('--text') + ';font:700 16px sans-serif}.ts{fill:' + cv('--text2') + ';font:13px sans-serif}.ln{stroke:' + cv('--text3') + ';stroke-width:2;fill:none}.ar{fill:' + cv('--text3') + '}.dv{stroke:' + cv('--div') + ';stroke-width:1.5;fill:none}' +
      '.bx{fill:' + cv('--card') + ';stroke:' + cv('--div') + ';stroke-width:1.5}.s1{fill:' + cv('--blue') + '}.s2{fill:' + cv('--purple') + '}.s3{fill:' + cv('--teal') + '}.s4{fill:' + cv('--green') + '}.s5{fill:' + cv('--red') + '}.s6{fill:' + cv('--orange') + '}' +
      '.b1{fill:#EFF6FF;stroke:' + cv('--blue') + ';stroke-width:1.5}.b2{fill:#F5F3FF;stroke:' + cv('--purple') + ';stroke-width:1.5}.b3{fill:#F0FDFA;stroke:' + cv('--teal') + ';stroke-width:1.5}.b4{fill:#F0FDF4;stroke:' + cv('--green') + ';stroke-width:1.5}.b5{fill:#FEF2F2;stroke:' + cv('--red') + ';stroke-width:1.5}.b6{fill:#FFF7ED;stroke:' + cv('--orange') + ';stroke-width:1.5}';
    var clone = svg.cloneNode(true);
    var st = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    st.textContent = css;
    clone.insertBefore(st, clone.firstChild);
    return new XMLSerializer().serializeToString(clone);
  }
  function svgPng(svg, name) {
    if (!svg) return;
    var vb = (svg.getAttribute('viewBox') || '0 0 800 1333').split(/\s+/).map(Number);
    var w = vb[2] * 2, h = vb[3] * 2;
    var blob = new Blob([inlineSvgCss(svg)], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob), img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      var a = document.createElement('a'); a.download = (name || 'plakat').replace(/[^\w\-]+/g, '_') + '.png'; a.href = c.toDataURL('image/png'); a.click();
    };
    img.src = url;
  }
  function printHtml(html, landscape) {
    $('#pageStyle').textContent = landscape ? '@page{size:landscape}' : '@page{size:portrait}';
    $('#printArea').innerHTML = html;
    document.body.classList.add('printing');
    window.print();
    setTimeout(function () { document.body.classList.remove('printing'); $('#printArea').innerHTML = ''; }, 300);
  }

  var sheet = $('#sheet'), sheetBody = $('#sheetBody');
  function openDlg(html) { sheetBody.innerHTML = html; sheet.hidden = false; $$('[data-close]', sheet).forEach(function (x) { x.onclick = closeDlg; }); }
  function closeDlg() { sheet.hidden = true; }

  /* ---------- Tools moduliga API ---------- */
  if (window.IHR_INIT) {
    window.IHR_INIT({
      P: P, M: M, V: V, view: view, $: $, $$: $$, esc: esc, rich: rich, plain: plain, ic: ic,
      get: get, put: put, shuffle: shuffle, num: num, fmt: fmt, pad: pad, TOPICS: TOPICS,
      setTab: setTab, setBar: setBar, onScroll: onScroll, cardH: cardH, loadAll: loadAll,
      grade: grade, prepQs: prepQs, printHtml: printHtml, uzNorm: uzNorm, uzCmp: uzCmp
    });
  }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  route();
})();
