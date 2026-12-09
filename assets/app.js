(function () {
  'use strict';
  var ALL = (window.WORKS || []).slice().sort(function (a, b) { return a.cls - b.cls || a.no - b.no; });
  var PER = 24;
  var COLORS = ['var(--ink)', 'var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];
  var TEXT = ['#fff', '#fff', 'var(--ink)', '#fff', '#fff', '#fff', '#fff']; // 2반 yellow needs dark text
  var TINT = ['#f3f4f8', '#fde8e4', '#fff3d6', '#dff3ea', '#e3ebfe', '#ece6fd', '#fbe3ec'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s || '').toLowerCase().replace(/[\s○·.,\-_]/g, ''); };
  var title = function (w) { return w.title || w.plan || '제목 없는 작품'; };
  var who = function (w) { return w.cls + '반 ' + w.no + '번 ' + w.name; };
  var kvars = function (c) { return '--k:' + COLORS[c] + ';--kt:' + TEXT[c]; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var shuffled = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  ALL.forEach(function (w) { w._hay = norm([w.id, title(w), w.plan, w.name, w.cls + '반' + w.no + '번', w.intro].join(' ')); });
  var byCls = {};
  ALL.forEach(function (w) { (byCls[w.cls] = byCls[w.cls] || []).push(w); });
  var classes = Object.keys(byCls).map(Number).sort();

  /* ---------- state lives in the URL, so back, refresh and shared links keep your place ---------- */
  var qs = new URLSearchParams(location.search);
  var S = { c: classes.indexOf(+qs.get('c')) > -1 ? +qs.get('c') : 0, q: qs.get('q') || '', p: Math.max(1, +qs.get('p') || 1) };
  var view = [], list = [], cur = -1;
  function syncURL() {
    var u = new URLSearchParams();
    if (S.c) u.set('c', S.c);
    if (S.q) u.set('q', S.q);
    if (S.p > 1) u.set('p', S.p);
    if (cur > -1 && list[cur]) u.set('w', list[cur].id);
    var s = u.toString();
    history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash);
  }

  /* ---------- hero: rolling counter ---------- */
  var odo = $('[data-total]'), total = String(ALL.length);
  odo.setAttribute('aria-label', total);
  odo.innerHTML = total.split('').map(function () {
    var s = ''; for (var k = 0; k < 20; k++) s += '<span>' + (k % 10) + '</span>';
    return '<span class="d" aria-hidden="true">' + s + '</span>';
  }).join('');
  var digits = $$('.d', odo);
  function roll() {
    digits.forEach(function (d, i) {
      d.style.transitionDelay = (i * 0.12) + 's';
      d.style.transform = 'translateY(' + (-(10 + +total[i]) * 1.1) + 'em)';
    });
  }
  if (reduce) roll(); else setTimeout(roll, 450);

  /* ---------- hero: class bars (a small chart you can click) ---------- */
  var max = Math.max.apply(null, classes.map(function (c) { return byCls[c].length; }));
  $('.bars').innerHTML = classes.map(function (c, i) {
    var n = byCls[c].length;
    return '<button type="button" data-cls="' + c + '" style="' + kvars(c) + ';--i:' + i + ';--h:' + Math.round(22 + 54 * n / max) + '" aria-label="' + c + '반 작품 ' + n + '개 보기">' +
      '<span class="bn">' + n + '</span><span class="bb"></span><span class="bl">' + c + '반</span></button>';
  }).join('');

  /* ---------- hero: wall of real screenshots ---------- */
  var COLS = 5, PERCOL = 9, mix = shuffled(ALL);
  $('.wall-plane').innerHTML = Array.apply(null, Array(COLS)).map(function (_, ci) {
    var part = mix.slice(ci * PERCOL, ci * PERCOL + PERCOL);
    var html = part.map(function (w) {
      return '<div class="wt" data-open="' + w.id + '" style="' + kvars(w.cls) + '"><div class="wt-bar"><i></i><i></i><i></i><span>' + w.cls + '반</span></div>' +
        '<img src="' + w.thumb + '" alt="" width="720" height="450" decoding="async"><b>' + esc(title(w)) + '</b></div>';
    }).join('');
    return '<div class="wcol' + (ci % 2 ? ' dn' : '') + '" style="--d:' + (64 + ci * 9) + 's">' + html + html + '</div>';
  }).join('');

  /* ---------- ribbons ---------- */
  var star = '<i></i>';
  var t1 = shuffled(ALL).slice(0, 36).map(function (w) { return '<span>' + esc(title(w)) + '</span>' + star; }).join('');
  var t2 = classes.map(function (c) { return '<span>2학년 ' + c + '반 ' + byCls[c].length + '개 작품</span>' + star; }).join('');
  t2 = t2 + t2;
  $('.rb-1 .rb-track').innerHTML = t1 + t1;
  $('.rb-2 .rb-track').innerHTML = t2 + t2;

  /* pause hero loops when it scrolls out of sight */
  var hero = $('.hero');
  new IntersectionObserver(function (es) { hero.classList.toggle('off', !es[0].isIntersecting); }).observe(hero);

  /* ---------- tabs with a sliding indicator ---------- */
  var tabs = $('.tabs'), ind = $('.tab-ind');
  tabs.insertAdjacentHTML('beforeend', [0].concat(classes).map(function (c) {
    var n = c ? byCls[c].length : ALL.length;
    return '<button type="button" role="tab" aria-controls="list-h" data-c="' + c + '" style="' + kvars(c) + '">' + (c ? c + '반' : '전체') + ' <small>' + n + '</small></button>';
  }).join(''));
  function paintTabs(scroll) {
    $$('button', tabs).forEach(function (b) {
      var on = +b.dataset.c === S.c;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      if (on) {
        ind.style.transform = 'translateX(' + b.offsetLeft + 'px)';
        ind.style.width = b.offsetWidth + 'px';
        ind.style.backgroundColor = COLORS[S.c];
        if (scroll && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: b.offsetLeft - tabs.clientWidth / 2 + b.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  }
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-c]');
    if (!b || +b.dataset.c === S.c) return;
    S.c = +b.dataset.c; S.p = 1;
    render(true);
  });
  tabs.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var bs = $$('button', tabs), i = bs.indexOf(document.activeElement);
    var n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length];
    n.focus(); n.click(); e.preventDefault();
  });
  window.addEventListener('resize', function () { paintTabs(false); });
  if (document.fonts) document.fonts.ready.then(function () { paintTabs(false); });

  /* ---------- search ---------- */
  var input = $('.search input'), sBox = $('.search'), timer;
  input.value = S.q;
  sBox.classList.toggle('has', !!S.q);
  input.addEventListener('input', function () {
    clearTimeout(timer);
    sBox.classList.toggle('has', !!input.value);
    timer = setTimeout(function () { S.q = input.value.trim(); S.p = 1; render(false); }, 140);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && input.value) { input.value = ''; input.dispatchEvent(new Event('input')); e.stopPropagation(); }
    if (e.key === 'Enter') input.blur();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || !V.hidden) return;
    var t = e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || e.target.isContentEditable) return;
    e.preventDefault();
    input.focus();
    input.scrollIntoView({ block: 'nearest' });
  });

  /* ---------- grid ---------- */
  var grid = $('.grid'), pager = $('.pager'), status = $('.status'), empty = $('.empty'), lt = $('.list-title');
  var ARROW_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>';
  var ARROW_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>';
  function filter() {
    var src = S.c ? byCls[S.c] : ALL, q = norm(S.q);
    return q ? src.filter(function (w) { return w._hay.indexOf(q) > -1; }) : src;
  }
  function scrollToList() {
    var top = $('#list').getBoundingClientRect().top - $('.top').offsetHeight;
    if (Math.abs(top) > 4) window.scrollTo({ top: window.scrollY + top, behavior: reduce ? 'auto' : 'smooth' });
  }
  var lastKey = '';
  function render(jump) {
    view = filter();
    var pages = Math.max(1, Math.ceil(view.length / PER));
    if (S.p > pages) S.p = pages;
    var from = (S.p - 1) * PER, slice = view.slice(from, from + PER);
    paintTabs(jump);

    var key = S.c + '|' + S.q;
    if (key !== lastKey || !lt.innerHTML) {
      lt.setAttribute('style', kvars(S.c));
      lt.innerHTML = (S.c ? '<span class="lt-mark" aria-hidden="true">' + S.c + '</span>' : '') +
        '<span class="lt-t">' + (S.c ? S.c + '반 작품' : '전체 작품') + ' <span class="lt-n">' + view.length + '</span></span>';
      lastKey = key;
    }

    if (!view.length) {
      status.textContent = '';
      empty.hidden = false;
      $('.empty-t').textContent = (S.c ? S.c + '반에서 ' : '') + '‘' + S.q + '’에 맞는 작품이 없어요';
      $('[data-reset]').textContent = S.c ? '검색 지우고 전체 반에서 보기' : '검색 지우기';
    } else {
      empty.hidden = true;
      status.textContent = (S.q ? '‘' + S.q + '’ 검색 결과, ' : '') +
        (pages > 1 ? (from + 1) + '–' + (from + slice.length) + '번째 작품' : '반과 번호 순서');
    }

    grid.innerHTML = slice.map(function (w, i) {
      return '<a class="card in" href="' + w.src + '" data-open="' + w.id + '" style="' + kvars(w.cls) + ';--i:' + i + '">' +
        '<span class="win"><span class="win-bar"><i></i><i></i><i></i><span>works/' + w.id + '</span></span>' +
        '<img src="' + w.thumb + '" alt="" width="720" height="450" loading="lazy" decoding="async"></span>' +
        '<span class="card-b"><span class="card-c" aria-hidden="true">' + w.cls + '반</span>' +
        '<span class="card-t"><b>' + esc(title(w)) + '</b><span>' + (S.c ? '' : w.cls + '반 ') + w.no + '번 ' + esc(w.name) + '</span></span></span></a>';
    }).join('');

    var h = '';
    if (pages > 1) {
      h += '<button type="button" data-p="' + (S.p - 1) + '"' + (S.p === 1 ? ' disabled' : '') + ' aria-label="이전 페이지">' + ARROW_L + '<span class="pg-t">이전</span></button>';
      for (var i = 1; i <= pages; i++) h += '<button type="button" data-p="' + i + '"' + (i === S.p ? ' aria-current="page"' : '') + ' aria-label="' + i + '페이지">' + i + '</button>';
      h += '<button type="button" data-p="' + (S.p + 1) + '"' + (S.p === pages ? ' disabled' : '') + ' aria-label="다음 페이지"><span class="pg-t">다음</span>' + ARROW_R + '</button>';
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

  /* ---------- "how it was made" loops only while visible ---------- */
  var how = $('.how');
  new IntersectionObserver(function (es) { how.classList.toggle('play', es[0].isIntersecting); }, { threshold: 0.25 }).observe(how);

  /* ---------- viewer ---------- */
  var V = $('.viewer'), stage = $('.v-stage', V), frame = $('iframe', V), lastFocus = null;
  var sideBtn = $('[data-side]', V), mobile = window.matchMedia('(max-width: 920px)');
  function sideOn() { var s = localStorage.getItem('side'); return s ? s === '1' : !mobile.matches; }
  function paintSide(on) { V.classList.toggle('no-side', !on); sideBtn.setAttribute('aria-pressed', on); }
  // A fresh iframe per work: changing src on one iframe adds browser-history entries,
  // which made Back step through the iframe instead of closing the viewer.
  function setFrame(src) {
    var n = frame.cloneNode(false);
    stage.classList.remove('ready');
    if (src) { n.addEventListener('load', function () { stage.classList.add('ready'); }); n.src = src; }
    frame.parentNode.replaceChild(n, frame);
    frame = n;
  }
  function fill(i) {
    var w = list[i]; cur = i;
    V.setAttribute('style', kvars(w.cls) + ';--kl:' + TINT[w.cls]);
    $('#v-title').textContent = title(w);
    $('.v-who span', V).textContent = who(w);
    $('.v-pos', V).textContent = (i + 1) + ' / ' + list.length;
    $('.v-new', V).href = w.src;
    $('.v-new', V).setAttribute('aria-label', title(w) + ' 새 탭에서 열기');
    $('.v-ph', V).src = w.thumb;
    $('.v-intro', V).textContent = w.intro || '기획서에 적은 소개가 없어요.';
    $('.v-user', V).textContent = w.user || '기획서에 적은 내용이 없어요.';
    $('.v-diff', V).textContent = w.diff || '기획서에 적은 내용이 없어요.';
    $('.v-side', V).scrollTop = 0;
    setFrame(w.src);
    document.title = title(w) + ' | 중화중학교 웹 프로젝트 전시관';
  }
  function show(id, push) {
    list = view.some(function (w) { return w.id === id; }) ? view : ALL;
    var i = list.findIndex(function (w) { return w.id === id; });
    if (i < 0) return false;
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
    return true;
  }
  // Opening from a picture: the screenshot grows into the viewer (View Transitions where supported).
  function open(id, push, from) {
    var img = from && from.querySelector('img');
    if (V.hidden && img && document.startViewTransition && !reduce) {
      img.style.viewTransitionName = 'work';
      var t = document.startViewTransition(function () {
        img.style.viewTransitionName = '';
        stage.style.viewTransitionName = 'work';
        show(id, push);
      });
      t.finished.finally(function () { stage.style.viewTransitionName = ''; });
    } else {
      var wasHidden = V.hidden;
      if (show(id, push) && wasHidden && !reduce) { V.classList.remove('anim'); void V.offsetWidth; V.classList.add('anim'); }
    }
  }
  function hide() {
    var done = function () {
      V.hidden = true; setFrame(''); document.body.classList.remove('locked'); cur = -1;
      document.title = '중화중학교 2학년 웹 프로젝트 전시관';
      syncURL();
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    };
    if (document.startViewTransition && !reduce) document.startViewTransition(done); else done();
  }
  function close() { if (history.state && history.state.w) history.back(); else hide(); }
  function go(d) { show(list[(cur + d + list.length) % list.length].id, false); }

  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // new-tab clicks go through
      e.preventDefault();
      open(o.dataset.open, true, o);
      return;
    }
    var b;
    if (e.target.closest('[data-close]')) close();
    else if (e.target.closest('[data-prev]')) go(-1);
    else if (e.target.closest('[data-next]')) go(1);
    else if (e.target.closest('[data-side]')) {
      var on = V.classList.contains('no-side');
      paintSide(on);
      localStorage.setItem('side', on ? '1' : '0');
    }
    else if ((b = e.target.closest('[data-cls]'))) {
      S.c = +b.dataset.cls; S.p = 1; S.q = ''; input.value = ''; sBox.classList.remove('has');
      render(true);
    }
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
    if (id) show(id, false); else if (!V.hidden) hide();
  });

  render(false);
  var start = qs.get('w');
  if (start) {
    history.replaceState(null, '', location.pathname + location.search.replace(/([?&])w=[^&]*&?/, '$1').replace(/[?&]$/, '') + location.hash);
    show(start, true);
  }
})();
