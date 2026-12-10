(function () {
  'use strict';
  var ALL = (window.WORKS || []).slice().sort(function (a, b) { return Number(a.studentId) - Number(b.studentId); });
  var PER = 24;
  var COLORS = ['var(--green)', 'var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];
  var TEXT = ['#fff', '#fff', 'var(--ink)', '#fff', '#fff', '#fff', '#fff']; // 2반 yellow needs dark text
  var TINT = ['#e7f1eb', '#fde8e4', '#fff3d6', '#dff3ea', '#e3ebfe', '#ece6fd', '#fbe3ec'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s || '').toLowerCase().replace(/[\s○·.,\-_]/g, ''); };
  var title = function (w) { return w.title || '제목 없는 작품'; };
  var who = function (w) { return w.studentId + ' ' + w.name; };
  var kvars = function (c) { return '--k:' + COLORS[c] + ';--kt:' + TEXT[c]; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var shuffled = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  ALL.forEach(function (w) { w._hay = norm([w.studentId, title(w), w.name, w.cls + '반' + Number(w.studentId.slice(-2)) + '번', w.intro].join(' ')); });
  var byCls = {};
  ALL.forEach(function (w) { (byCls[w.cls] = byCls[w.cls] || []).push(w); });
  var classes = Object.keys(byCls).map(Number).sort();

  var HOME = !!$('.wall-plane'), GALLERY = !!$('.grid');
  var qs = new URLSearchParams(location.search);
  var view = [], list = [], cur = -1;
  var S = { c: classes.indexOf(+qs.get('c')) > -1 ? +qs.get('c') : classes[0], q: qs.get('q') || '', p: Math.max(1, +qs.get('p') || 1) };

  function pageTitle() {
    if (!GALLERY) return '중화중학교 2학년 웹 프로젝트 전시관';
    return (S.q ? '‘' + S.q + '’ 검색' : S.c + '반 작품') + ' | 중화중학교 2학년 웹 프로젝트 전시관';
  }
  /* state lives in the URL, so back, refresh and shared links keep your place */
  function syncURL() {
    var u = new URLSearchParams();
    if (GALLERY) {
      u.set('c', S.c);
      if (S.q) u.set('q', S.q);
      if (S.p > 1) u.set('p', S.p);
    }
    if (cur > -1 && list[cur]) u.set('w', list[cur].id);
    var s = u.toString();
    history.replaceState(history.state, '', location.pathname + (s ? '?' + s : '') + location.hash);
  }

  /* ================= home ================= */
  if (HOME) {
    /* links from the old one-page gallery */
    var old = location.hash.match(/^#room-(\d)$/);
    if (old || location.hash === '#hall') { location.replace('gallery.html' + (old ? '?c=' + old[1] : '')); return; }
    var wq = ALL.filter(function (w) { return w.id === qs.get('w'); })[0];
    if (wq) { location.replace('gallery.html?c=' + wq.cls + '&w=' + wq.id); return; }

    /* rolling counter */
    var odo = $('[data-total]'), total = String(ALL.length);
    odo.setAttribute('aria-label', total);
    odo.innerHTML = total.split('').map(function () {
      var s = ''; for (var k = 0; k < 20; k++) s += '<span>' + (k % 10) + '</span>';
      return '<span class="d" aria-hidden="true">' + s + '</span>';
    }).join('');
    var roll = function () {
      $$('.d', odo).forEach(function (d, i) {
        d.style.transitionDelay = (i * 0.12) + 's';
        d.style.transform = 'translateY(' + (-(10 + +total[i]) * 1.1) + 'em)';
      });
    };
    if (reduce) roll(); else setTimeout(roll, 450);

    /* class bars: a small chart whose bars open that class */
    var max = Math.max.apply(null, classes.map(function (c) { return byCls[c].length; }));
    $('.bars').innerHTML = classes.map(function (c, i) {
      var n = byCls[c].length;
      return '<a href="gallery.html?c=' + c + '" style="' + kvars(c) + ';--i:' + i + ';--h:' + Math.round(22 + 54 * n / max) + '" aria-label="' + c + '반 작품 ' + n + '개 보기">' +
        '<span class="bn">' + n + '</span><span class="bb"></span><span class="bl">' + c + '반</span></a>';
    }).join('');

    /* wall of real screenshots: every work appears, all rising slowly; it is only a display */
    var mix = shuffled(ALL), COLS = 5, WALL_SPEED = [26, 32, 24, 30, 28]; // px per second
    $('.wall-plane').innerHTML = mix.slice(0, COLS).map(function (_, ci) {
      var html = mix.filter(function (_, k) { return k % COLS === ci; }).map(function (w) {
        return '<div class="wt" style="' + kvars(w.cls) + '"><div class="wt-bar"><i></i><i></i><i></i><span>' + w.cls + '반</span></div>' +
          '<img src="' + w.thumb + '" alt="" width="720" height="450" decoding="async"><b>' + esc(title(w)) + '</b></div>';
      }).join('');
      return '<div class="wcol">' + html + html + '</div>';
    }).join('');

    /* ribbons: all titles, split between the two, so no group of students is singled out */
    var star = '<i></i>', names = shuffled(ALL).map(function (w) { return '<span>' + esc(title(w)) + '</span>' + star; });
    var half1 = names.filter(function (_, k) { return k % 2 === 0; }).join('');
    var half2 = names.filter(function (_, k) { return k % 2 === 1; }).join('');
    $('.rb-1 .rb-track').innerHTML = half1 + half1;
    $('.rb-2 .rb-track').innerHTML = half2 + half2;

    /* steady speeds whatever the content length; slower if the device asks for less motion */
    var slow = reduce ? 0.6 : 1;
    var pace = function () {
      // 'important' so the reduced-motion stylesheet rule does not cut these slow loops to nothing
      $$('.wcol').forEach(function (col, i) {
        var d = col.offsetHeight / 2 / (WALL_SPEED[i] * slow);
        col.style.setProperty('animation-duration', d + 's', 'important');
        if (!col.dataset.start) col.dataset.start = Math.random();
        col.style.setProperty('animation-delay', (-col.dataset.start * d) + 's', 'important');
      });
      $$('.rb-track').forEach(function (t, i) {
        t.style.setProperty('animation-duration', (t.scrollWidth / 2 / ((i ? 60 : 48) * slow)) + 's', 'important');
        t.style.setProperty('animation-delay', '0s', 'important');
      });
    };
    pace();
    if (document.fonts) document.fonts.ready.then(pace);

    /* pause button for the moving wall and ribbons */
    var mBtn = $('[data-motion]');
    var setMotion = function (off) {
      $('.hero').classList.toggle('paused', off);
      mBtn.setAttribute('aria-pressed', off);
      $('span', mBtn).textContent = off ? '다시 움직이기' : '움직임 멈추기';
      try { localStorage.setItem('motion', off ? 'off' : 'on'); } catch (e) {}
    };
    var savedMotion = null;
    try { savedMotion = localStorage.getItem('motion'); } catch (e) {}
    setMotion(savedMotion === 'off');
    mBtn.addEventListener('click', function () { setMotion(mBtn.getAttribute('aria-pressed') !== 'true'); });

    /* loops run only while they can be seen */
    var hero = $('.hero');
    new IntersectionObserver(function (es) { hero.classList.toggle('off', !es[0].isIntersecting); }).observe(hero);
    var how = $('.how');
    new IntersectionObserver(function (es) { how.classList.toggle('play', es[0].isIntersecting); }, { threshold: 0.25 }).observe(how);
  }

  /* ================= gallery ================= */
  var render = function () {};
  var input, sBox;
  if (GALLERY) {
    var tabs = $('.tabs'), ind = $('.tab-ind'), head = $('.g-head'), gTitle = $('.g-title'), gBig = $('.g-big');
    var grid = $('.grid'), pager = $('.pager'), status = $('.status'), empty = $('.empty');
    var ARROW_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>';
    var ARROW_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>';
    input = $('.search input'); sBox = $('.search');

    /* class tabs: one class at a time, changed only by clicking */
    tabs.insertAdjacentHTML('beforeend', classes.map(function (c) {
      return '<button type="button" role="tab" aria-controls="list" data-c="' + c + '" style="' + kvars(c) + '">' + c + '반 <small>' + byCls[c].length + '</small></button>';
    }).join(''));
    var paintTabs = function (scroll) {
      tabs.classList.toggle('searching', !!S.q);
      $$('button', tabs).forEach(function (b) {
        var mine = +b.dataset.c === S.c, on = mine && !S.q;
        b.setAttribute('aria-selected', on);
        b.tabIndex = mine ? 0 : -1;
        if (mine) {
          ind.style.transform = 'translateX(' + b.offsetLeft + 'px)';
          ind.style.width = b.offsetWidth + 'px';
          ind.style.backgroundColor = COLORS[S.c];
          if (scroll && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: b.offsetLeft - tabs.clientWidth / 2 + b.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
        }
      });
    };
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]');
      if (!b) return;
      var c = +b.dataset.c;
      if (c === S.c && !S.q) return;
      if (S.q) { input.value = ''; sBox.classList.remove('has'); S.q = ''; }
      S.c = c; S.p = 1;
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

    /* search looks through every class */
    var timer;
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
    });

    var scrollToList = function () {
      var top = $('#list').getBoundingClientRect().top - $('.top').offsetHeight;
      if (top < 0) window.scrollTo({ top: window.scrollY + top, behavior: reduce ? 'auto' : 'smooth' });
    };
    var lastKey = '';
    render = function (jump) {
      var q = norm(S.q);
      view = q ? ALL.filter(function (w) { return w._hay.indexOf(q) > -1; }) : byCls[S.c];
      var pages = Math.max(1, Math.ceil(view.length / PER));
      if (S.p > pages) S.p = pages;
      var from = (S.p - 1) * PER, slice = view.slice(from, from + PER);
      paintTabs(jump);

      var key = (S.q ? 'q' : S.c) + '|' + view.length;
      if (key !== lastKey) {
        var tone = S.q ? 0 : S.c;
        head.setAttribute('style', kvars(tone));
        gTitle.innerHTML = '<span class="t">' + (S.q ? '‘' + esc(S.q) + '’ 검색 결과' : S.c + '반 작품') + '</span> <span class="n">' + view.length + '개</span>';
        gBig.textContent = S.q ? '' : S.c;
        gBig.classList.remove('in'); void gBig.offsetWidth; gBig.classList.add('in');
        lastKey = key;
      }
      document.title = pageTitle();

      if (!view.length) {
        status.textContent = '';
        empty.hidden = false;
        $('.empty-t').textContent = '‘' + S.q + '’에 맞는 작품이 없어요';
        $('[data-reset]').textContent = '검색 지우고 ' + S.c + '반 보기';
      } else {
        empty.hidden = true;
        status.textContent = S.q
          ? '모든 반에서 찾았어요. ' + (pages > 1 ? (from + 1) + '–' + (from + slice.length) + '번째 작품' : '')
          : '번호 순서';
      }

      grid.innerHTML = slice.map(function (w, i) {
        return '<a class="card in" href="' + w.src + '" data-open="' + w.id + '" style="' + kvars(w.cls) + ';--i:' + i + '">' +
          '<span class="win"><span class="win-bar"><i></i><i></i><i></i><span>학번 ' + esc(w.studentId) + '</span></span>' +
          '<img src="' + w.thumb + '" alt="" width="720" height="450" loading="lazy" decoding="async"></span>' +
          '<span class="card-b"><span class="card-c" aria-hidden="true">' + Number(w.studentId.slice(-2)) + '번</span>' +
          '<span class="card-t"><b>' + esc(title(w)) + '</b><span>' + esc(who(w)) + '</span></span></span></a>';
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
    };
    pager.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-p]');
      if (!b || b.disabled) return;
      S.p = +b.dataset.p;
      render(true);
    });
    $('[data-reset]').addEventListener('click', function () {
      input.value = ''; sBox.classList.remove('has');
      S.q = ''; S.p = 1;
      render(false);
      input.focus();
    });
  }

  /* ================= viewer (gallery page) ================= */
  var V = $('.viewer');
  if (V) {
    var stage = $('.v-stage', V), frame = $('iframe', V), lastFocus = null;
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
      $('.v-effect', V).textContent = w.effect;
      $('.v-diff', V).textContent = w.diff || '기획서에 적은 내용이 없어요.';
      $('.v-side', V).scrollTop = 0;
      setFrame(w.src);
      document.title = title(w) + ' | 중화중학교 웹 프로젝트 전시관';
    }
    function show(id, push) {
      var w = ALL.filter(function (x) { return x.id === id; })[0];
      if (!w) return false;
      // previous/next stay inside what you were looking at: the search results, or the work's own class
      list = view.indexOf(w) > -1 ? view : byCls[w.cls];
      if (V.hidden) {
        lastFocus = document.activeElement;
        V.hidden = false;
        document.body.classList.add('locked');
        paintSide(sideOn());
      }
      fill(list.indexOf(w));
      var u = new URLSearchParams(location.search); u.set('w', id);
      history[push ? 'pushState' : 'replaceState']({ w: id }, '', location.pathname + '?' + u + location.hash);
      $('.v-back', V).focus();
      return true;
    }
    // same-page transitions must not pick up the header and panel names used between pages
    function transition(fn) {
      var root = document.documentElement;
      root.classList.add('vt-local');
      var t = document.startViewTransition(fn);
      t.finished.finally(function () { root.classList.remove('vt-local'); });
      return t;
    }
    // Opening from a picture: the screenshot grows into the viewer.
    function open(id, push, from) {
      var img = from && from.querySelector('img');
      if (V.hidden && img && document.startViewTransition && !reduce) {
        img.style.viewTransitionName = 'work';
        transition(function () {
          img.style.viewTransitionName = '';
          stage.style.viewTransitionName = 'work';
          show(id, push);
        }).finished.finally(function () { stage.style.viewTransitionName = ''; });
      } else {
        var wasHidden = V.hidden;
        if (show(id, push) && wasHidden && !reduce) { V.classList.remove('anim'); void V.offsetWidth; V.classList.add('anim'); }
      }
    }
    function hide() {
      var done = function () {
        V.hidden = true; setFrame(''); document.body.classList.remove('locked'); cur = -1;
        document.title = pageTitle();
        syncURL();
        if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
      };
      if (document.startViewTransition && !reduce) transition(done); else done();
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
      if (e.target.closest('[data-close]')) close();
      else if (e.target.closest('[data-prev]')) go(-1);
      else if (e.target.closest('[data-next]')) go(1);
      else if (e.target.closest('[data-side]')) {
        var on = V.classList.contains('no-side');
        paintSide(on);
        localStorage.setItem('side', on ? '1' : '0');
      }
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
    V.addEventListener('open-work', function (e) { show(e.detail, true); });
  }

  render(false);
  var start = qs.get('w');
  if (start && V) {
    history.replaceState(null, '', location.pathname + location.search.replace(/([?&])w=[^&]*&?/, '$1').replace(/[?&]$/, '') + location.hash);
    V.dispatchEvent(new CustomEvent('open-work', { detail: start }));
  }
})();
