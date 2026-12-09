(function () {
  'use strict';
  var ALL = (window.WORKS || []).slice().sort(function (a, b) { return a.cls - b.cls || a.no - b.no; });
  var PER = 24;
  var COLORS = ['', 'var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s || '').toLowerCase().replace(/[\s○·.,\-_]/g, ''); };
  var title = function (w) { return w.title || w.plan || '제목 없는 작품'; };
  var who = function (w) { return w.cls + '반 ' + w.no + '번 ' + w.name; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  ALL.forEach(function (w) {
    w._hay = norm([w.id, title(w), w.plan, w.name, w.cls + '반' + w.no + '번', w.intro].join(' '));
  });

  var byCls = {};
  ALL.forEach(function (w) { (byCls[w.cls] = byCls[w.cls] || []).push(w); });
  var classes = Object.keys(byCls).map(Number).sort();

  /* ---------- state (kept in the URL so back/refresh/share keep your place) ---------- */
  var qs = new URLSearchParams(location.search);
  var S = {
    c: classes.indexOf(+qs.get('c')) > -1 ? +qs.get('c') : 0,
    q: qs.get('q') || '',
    p: Math.max(1, +qs.get('p') || 1)
  };
  var view = [];

  function syncURL() {
    var u = new URLSearchParams();
    if (S.c) u.set('c', S.c);
    if (S.q) u.set('q', S.q);
    if (S.p > 1) u.set('p', S.p);
    if (cur > -1 && list[cur]) u.set('w', list[cur].id);
    var s = u.toString();
    history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash);
  }

  /* ---------- hero ---------- */
  $('[data-total]').textContent = ALL.length;
  var pool = ALL.filter(function (w) { return w.intro && w.intro.length > 20; });
  var pickIdx = -1;
  function shuffle() {
    var i;
    do { i = Math.floor(Math.random() * pool.length); } while (pool.length > 1 && i === pickIdx);
    pickIdx = i;
    var w = pool[i], card = $('.pick-card');
    card.dataset.open = w.id;
    card.href = w.src;
    card.style.setProperty('--k', COLORS[w.cls]);
    card.setAttribute('aria-label', title(w) + ', ' + who(w) + ', 열어 보기');
    $('img', card).src = w.thumb;
    $('.pick-who', card).textContent = who(w);
    $('.pick-title', card).textContent = title(w);
    $('.pick-intro', card).textContent = w.intro;
  }
  if (pool.length) shuffle();

  /* ---------- tabs ---------- */
  var tabs = $('.tabs');
  tabs.innerHTML = [0].concat(classes).map(function (c) {
    var n = c ? byCls[c].length : ALL.length;
    return '<button type="button" role="tab" data-c="' + c + '"' + (c ? ' style="--k:' + COLORS[c] + '"' : '') + '>' +
      (c ? '<i class="dot"></i>' + c + '반' : '전체') + ' <small>' + n + '</small></button>';
  }).join('');
  function paintTabs() {
    $$('button', tabs).forEach(function (b) {
      var on = +b.dataset.c === S.c;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
  }
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-c]');
    if (!b) return;
    S.c = +b.dataset.c; S.p = 1;
    render(true);
  });
  tabs.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var bs = $$('button', tabs), i = bs.indexOf(document.activeElement);
    var n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length];
    n.focus(); n.click(); e.preventDefault();
  });

  /* ---------- search ---------- */
  var input = $('.search input'), sBox = $('.search'), timer;
  input.value = S.q;
  sBox.classList.toggle('has', !!S.q);
  input.addEventListener('input', function () {
    clearTimeout(timer);
    sBox.classList.toggle('has', !!input.value);
    timer = setTimeout(function () { S.q = input.value.trim(); S.p = 1; render(false); }, 120);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && input.value) { input.value = ''; input.dispatchEvent(new Event('input')); e.stopPropagation(); }
    if (e.key === 'Enter') { input.blur(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || !V.hidden) return;
    var t = e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || e.target.isContentEditable) return;
    e.preventDefault();
    input.focus();
  });

  /* ---------- grid ---------- */
  var grid = $('.grid'), pager = $('.pager'), status = $('.status'), empty = $('.empty');
  function filter() {
    var list = S.c ? byCls[S.c] : ALL;
    var q = norm(S.q);
    return q ? list.filter(function (w) { return w._hay.indexOf(q) > -1; }) : list;
  }
  function scrollToList() {
    var top = $('#list').getBoundingClientRect().top;
    if (top < 0) window.scrollTo({ top: window.scrollY + top - $('.top').offsetHeight + 1, behavior: reduce ? 'auto' : 'smooth' });
  }
  function render(jump) {
    view = filter();
    var pages = Math.max(1, Math.ceil(view.length / PER));
    if (S.p > pages) S.p = pages;
    var from = (S.p - 1) * PER, slice = view.slice(from, from + PER);
    paintTabs();

    var scope = S.c ? S.c + '반' : '전체';
    if (!view.length) {
      status.textContent = '';
      empty.hidden = false;
      $('.empty-t').textContent = scope + '에서 ‘' + S.q + '’에 맞는 작품을 찾지 못했어요';
      $('[data-reset]').textContent = S.c ? '검색 지우고 전체 반 보기' : '검색 지우기';
    } else {
      empty.hidden = true;
      status.innerHTML = '<b>' + scope + ' ' + view.length + '개</b>' +
        (S.q ? ' ‘' + esc(S.q) + '’ 검색 결과' : ' 작품, 반과 번호 순서') +
        (pages > 1 ? ' <span>(' + (from + 1) + '–' + (from + slice.length) + '번째)</span>' : '');
    }

    grid.innerHTML = slice.map(function (w) {
      return '<a class="card" href="' + w.src + '" data-open="' + w.id + '" style="--k:' + COLORS[w.cls] + '">' +
        '<span class="th"><img src="' + w.thumb + '" alt="" width="720" height="450" loading="lazy" decoding="async"></span>' +
        '<h3>' + esc(title(w)) + '</h3>' +
        '<span class="meta"><i class="dot"></i>' + esc(who(w)) + '</span></a>';
    }).join('');

    var h = '';
    if (pages > 1) {
      h += '<button type="button" data-p="' + (S.p - 1) + '"' + (S.p === 1 ? ' disabled' : '') + ' aria-label="이전 페이지">이전</button>';
      for (var i = 1; i <= pages; i++) h += '<button type="button" data-p="' + i + '"' + (i === S.p ? ' aria-current="page"' : '') + ' aria-label="' + i + '페이지">' + i + '</button>';
      h += '<button type="button" data-p="' + (S.p + 1) + '"' + (S.p === pages ? ' disabled' : '') + ' aria-label="다음 페이지">다음</button>';
    }
    pager.innerHTML = h;
    syncURL();
    if (jump) scrollToList();
  }
  pager.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-p]');
    if (!b || b.disabled) return;
    S.p = +b.dataset.p;
    render(true);
  });
  $('[data-reset]').addEventListener('click', function () {
    input.value = ''; sBox.classList.remove('has');
    S.q = ''; S.c = 0; S.p = 1;
    render(false);
    input.focus();
  });

  /* ---------- viewer ---------- */
  var V = $('.viewer'), frame = $('iframe', V), cur = -1, lastFocus = null, list = [];
  var sideBtn = $('[data-side]', V);
  var mobile = window.matchMedia('(max-width: 900px)');
  function sideOn() {
    var saved = localStorage.getItem('side');
    return saved ? saved === '1' : !mobile.matches;
  }
  function paintSide(on) {
    V.classList.toggle('no-side', !on);
    sideBtn.setAttribute('aria-pressed', on);
  }
  // A fresh iframe per work: changing src on the same iframe adds browser-history
  // entries, which made Back step through the iframe instead of closing the viewer.
  function setFrame(src) {
    var n = frame.cloneNode(false);
    if (src) n.src = src;
    frame.parentNode.replaceChild(n, frame);
    frame = n;
  }
  function fill(i) {
    var w = list[i]; cur = i;
    V.style.setProperty('--k', COLORS[w.cls]);
    $('#v-title').textContent = title(w);
    $('.v-who', V).textContent = who(w);
    $('.v-pos', V).textContent = (i + 1) + ' / ' + list.length;
    $('.v-new', V).href = w.src;
    $('.v-intro', V).textContent = w.intro || '기획서에 적은 소개가 없어요.';
    $('.v-user', V).textContent = w.user || '기획서에 적은 내용이 없어요.';
    $('.v-diff', V).textContent = w.diff || '기획서에 적은 내용이 없어요.';
    $('.v-side', V).scrollTop = 0;
    setFrame(w.src);
    document.title = title(w) + ' | 중화중학교 웹 프로젝트 전시관';
  }
  function open(id, push) {
    list = view.some(function (w) { return w.id === id; }) ? view : ALL;
    var i = list.findIndex(function (w) { return w.id === id; });
    if (i < 0) return;
    if (V.hidden) {
      lastFocus = document.activeElement;
      V.hidden = false;
      document.body.classList.add('locked');
      paintSide(sideOn());
    }
    fill(i);
    var u = new URLSearchParams(location.search); u.set('w', id);
    history[push ? 'pushState' : 'replaceState']({ w: id }, '', location.pathname + '?' + u + location.hash);
    $('.v-back', V).focus();
  }
  function hide() {
    V.hidden = true; setFrame(''); document.body.classList.remove('locked'); cur = -1;
    document.title = '중화중학교 2학년 웹 프로젝트 전시관';
    syncURL();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function close() { if (history.state && history.state.w) history.back(); else hide(); }
  function go(d) { open(list[(cur + d + list.length) % list.length].id, false); }

  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o && o.dataset.open) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let new-tab clicks through
      e.preventDefault();
      open(o.dataset.open, true);
      return;
    }
    if (e.target.closest('[data-close]')) close();
    else if (e.target.closest('[data-prev]')) go(-1);
    else if (e.target.closest('[data-next]')) go(1);
    else if (e.target.closest('[data-side]')) {
      var on = V.classList.contains('no-side');
      paintSide(on);
      localStorage.setItem('side', on ? '1' : '0');
    }
    else if (e.target.closest('[data-shuffle]')) shuffle();
    else if (e.target.closest('[data-random]')) open(ALL[Math.floor(Math.random() * ALL.length)].id, true);
  });
  document.addEventListener('keydown', function (e) {
    if (V.hidden) return;
    var onBtn = e.target === document.body || (V.contains(e.target) && e.target.tagName === 'BUTTON');
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft' && onBtn) go(-1);
    else if (e.key === 'ArrowRight' && onBtn) go(1);
    else if (e.key === 'Tab') {
      var f = $$('button, a[href]', V).filter(function (b) { return b.offsetParent; }).concat([frame]);
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('popstate', function (e) {
    var id = e.state && e.state.w;
    if (id) open(id, false); else if (!V.hidden) hide();
  });

  render(false);
  var start = qs.get('w');
  if (start) {
    history.replaceState(null, '', location.pathname + location.search.replace(/([?&])w=[^&]*&?/, '$1').replace(/[?&]$/, '') + location.hash);
    open(start, true);
  }
})();
