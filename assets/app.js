(function () {
  'use strict';
  var W = (window.WORKS || []).slice().sort(function (a, b) { return a.cls - b.cls || a.no - b.no; });
  var COLORS = ['', 'var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var byCls = {};
  W.forEach(function (w) { (byCls[w.cls] = byCls[w.cls] || []).push(w); });
  var classes = Object.keys(byCls).map(Number).sort();
  var label = function (w) { return '2학년 ' + w.cls + '반 ' + w.no + '번'; };
  var name = function (w) { return w.title || w.plan || '제목 없음'; };

  /* top bar class links */
  $('.top-cls').innerHTML = classes.map(function (c) {
    return '<a href="#room-' + c + '" style="--k:' + COLORS[c] + '">' + c + '반</a>';
  }).join('');

  /* hero: count-up */
  var countEl = $('[data-total]');
  (function count() {
    var total = W.length, t0 = null, dur = reduce ? 1 : 1400;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      countEl.textContent = Math.round(total * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, reduce ? 0 : 350);
  })();

  /* hero: wall of real thumbnails */
  var shuffled = W.slice().sort(function () { return Math.random() - 0.5; });
  $$('.wall .col').forEach(function (col, i) {
    var part = shuffled.filter(function (_, k) { return k % 3 === i; }).slice(0, 12);
    var html = part.map(function (w) {
      return '<div class="tile" style="--k:' + COLORS[w.cls] + '"><img src="' + w.thumb + '" alt="" loading="lazy"><span><em>' + w.cls + '반</em>' + esc(name(w)) + '</span></div>';
    }).join('');
    col.innerHTML = html + html;
  });

  /* story: a real proposal → code → finished page */
  var pool = W.filter(function (w) { return w.user && w.diff && w.title; });
  var f = pool[Math.floor(Math.random() * pool.length)] || W[0];
  if (f) {
    $('.sheet-who').textContent = label(f) + ' ' + f.name;
    $('.sp-title').textContent = f.plan || name(f);
    $('.sp-user').textContent = f.user || '';
    $('.sp-diff').textContent = f.diff || '';
    $('.s-code code').innerHTML =
      '<span class="t">&lt;!doctype html&gt;</span>\n' +
      '<span class="t">&lt;html</span> <span class="a">lang</span>=<span class="s">"ko"</span><span class="t">&gt;</span>\n' +
      '<span class="t">&lt;title&gt;</span>' + esc(name(f)) + '<span class="t">&lt;/title&gt;</span>\n' +
      '<span class="t">&lt;body&gt;</span>\n' +
      '  <span class="t">&lt;h1&gt;</span>' + esc(name(f)) + '<span class="t">&lt;/h1&gt;</span>\n' +
      '  <span class="t">&lt;script&gt;</span>\n' +
      '    <span class="a">// 누가 쓸까? ' + esc((f.user || '').split(/[.,\n]/)[0].slice(0, 24)) + '</span>\n' +
      '    <span class="t">function</span> start() { ... }\n' +
      '  <span class="t">&lt;/script&gt;</span><span class="caret"></span>';
    $('.s-web img').src = f.thumb;
    $('.sw-url').textContent = '중화중 ' + f.cls + '반 ' + f.no + '번';
  }
  var story = $('.story'), stage = $('.story-stage'), steps = $$('.steps li');
  function onStory() {
    var r = story.getBoundingClientRect();
    var p = Math.min(0.999, Math.max(0, -r.top / (r.height - window.innerHeight)));
    var s = Math.floor(p * 3);
    if (stage.dataset.step !== String(s)) {
      stage.dataset.step = s;
      steps.forEach(function (li, i) { li.classList.toggle('on', i === s); });
    }
  }
  window.addEventListener('scroll', onStory, { passive: true });
  onStory();

  /* class band */
  var rots = ['-2deg', '1.5deg', '-1deg', '2deg', '-1.5deg', '1deg'];
  $('.cls-row').innerHTML = classes.map(function (c, i) {
    return '<a class="cls-card" href="#room-' + c + '" style="--k:' + COLORS[c] + ';--r:' + rots[i % 6] + ';transition-delay:' + (i * 80) + 'ms"><b>' + c + '반</b><span><span class="n" data-n="' + byCls[c].length + '">0</span> 작품</span></a>';
  }).join('');

  /* hall */
  $('.hall-tabs').innerHTML = classes.map(function (c, i) {
    return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-c="' + c + '" style="--k:' + COLORS[c] + '">2학년 ' + c + '반</button>';
  }).join('');
  $('.hall-body').innerHTML = classes.map(function (c) {
    return '<section class="room" id="room-' + c + '" style="--k:' + COLORS[c] + '"><div class="room-h"><h3>' + c + '반</h3><span>' + byCls[c].length + '개 작품 · 번호순</span></div><div class="grid">' +
      byCls[c].map(function (w, i) {
        return '<article class="card" style="--r:' + (i % 2 ? '0.7deg' : '-0.7deg') + ';transition-delay:' + ((i % 4) * 70) + 'ms">' +
          '<div class="th"><img src="' + w.thumb + '" alt="" loading="lazy"><span class="no">' + w.no + '번</span></div>' +
          '<h4>' + esc(name(w)) + '</h4><p class="who">' + label(w) + ' ' + esc(w.name) + '</p>' +
          (w.intro ? '<p class="in-t">' + esc(w.intro) + '</p>' : '') +
          '<button class="hit" type="button" data-open="' + w.id + '" aria-label="' + esc(name(w)) + ' 열기, ' + label(w) + '"></button></article>';
      }).join('') + '</div></section>';
  }).join('');

  $('.hall-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-c]');
    if (b) document.getElementById('room-' + b.dataset.c).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* reveal + count on view */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      var n = e.target.querySelector('[data-n]');
      if (n) {
        var to = +n.dataset.n, k = 0;
        var t = setInterval(function () { n.textContent = ++k; if (k >= to) clearInterval(t); }, reduce ? 0 : 40);
      }
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$('.card,.cls-card').forEach(function (el) { io.observe(el); });

  /* scroll spy for tabs and top links */
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var c = e.target.id.split('-')[1];
      $$('.hall-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.c === c); });
      $$('.top-cls a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#room-' + c); });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('.room').forEach(function (r) { spy.observe(r); });

  /* viewer */
  var V = $('.viewer'), frame = $('iframe', V), cur = -1, lastFocus = null;
  function fill(i) {
    var w = W[i]; cur = i;
    V.style.setProperty('--k', COLORS[w.cls]);
    $('.v-cls', V).textContent = label(w);
    $('#v-title').textContent = name(w) + '  ·  ' + w.name;
    $('.v-pos', V).textContent = (i + 1) + ' / ' + W.length;
    $('.v-intro', V).textContent = w.intro || '기획서에 소개가 없어요.';
    $('.v-user', V).textContent = w.user || '기획서에 적힌 내용이 없어요.';
    $('.v-diff', V).textContent = w.diff || '기획서에 적힌 내용이 없어요.';
    $('.v-side', V).scrollTop = 0;
    frame.src = w.src;
  }
  function open(id, push) {
    var i = W.findIndex(function (w) { return w.id === id; });
    if (i < 0) return;
    if (V.hidden) { lastFocus = document.activeElement; V.hidden = false; document.body.classList.add('locked'); }
    fill(i);
    if (push) history.pushState({ w: id }, '', '?w=' + id + location.hash);
    else history.replaceState({ w: id }, '', '?w=' + id + location.hash);
    $('.v-back', V).focus();
  }
  function hide() {
    V.hidden = true; frame.src = 'about:blank'; document.body.classList.remove('locked'); cur = -1;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function close() { if (history.state && history.state.w) history.back(); else { hide(); history.replaceState(null, '', location.pathname + location.hash); } }
  function go(d) { open(W[(cur + d + W.length) % W.length].id, false); }

  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { open(o.dataset.open, true); return; }
    if (e.target.closest('[data-close]')) close();
    else if (e.target.closest('[data-prev]')) go(-1);
    else if (e.target.closest('[data-next]')) go(1);
    else if (e.target.closest('[data-wide]')) {
      var on = V.classList.toggle('wide');
      $('[data-wide]', V).setAttribute('aria-pressed', on);
      $('[data-wide]', V).textContent = on ? '요약 보기' : '크게 보기';
    } else if (e.target.closest('[data-random]')) open(W[Math.floor(Math.random() * W.length)].id, true);
  });
  document.addEventListener('keydown', function (e) {
    if (V.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft' && e.target === document.body || e.key === 'ArrowLeft' && V.contains(e.target) && e.target.tagName === 'BUTTON') go(-1);
    else if (e.key === 'ArrowRight' && e.target === document.body || e.key === 'ArrowRight' && V.contains(e.target) && e.target.tagName === 'BUTTON') go(1);
    else if (e.key === 'Tab') {
      var f = $$('button', V).filter(function (b) { return b.offsetParent; }).concat([frame]);
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('popstate', function (e) {
    var id = e.state && e.state.w;
    if (id) open(id, false); else if (!V.hidden) hide();
  });
  var start = new URLSearchParams(location.search).get('w');
  if (start) { history.replaceState(null, '', location.pathname); open(start, true); }
})();
