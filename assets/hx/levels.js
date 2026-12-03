/* Hanflux Design Menu · the level tiles on the home page.
   Each tile shows a poster at once; a short muted loop recorded from the real site fades in over it once it
   is on screen and the page has settled. Only tiles in view play. Skipped with reduced motion or data saver.
   Also: swipe dots for the tiles on phones. */
(function () {
  'use strict';
  var D = document, W = window;
  var tiles = [].slice.call(D.querySelectorAll('.lv'));
  var reduce = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conn = navigator.connection || {};
  var saver = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');

  function load(t) {
    var v = t.querySelector('.lv-v');
    if (!v || v.__ld) return;
    v.__ld = true;
    v.src = v.getAttribute('data-src');
    v.addEventListener('canplay', function () { t.classList.add('vid-ready'); if (t.__vis) play(t); }, { once: true });
    v.load();
  }
  function play(t) {
    var v = t.querySelector('.lv-v'); if (!v || !t.classList.contains('vid-ready')) return;
    var p = v.play(); if (p && p.then) p.then(function () { t.classList.add('vid-on'); }).catch(function () {});
  }
  function pause(t) { var v = t.querySelector('.lv-v'); if (v && !v.paused) v.pause(); }

  if (!reduce && !saver && 'IntersectionObserver' in W && tiles.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var t = e.target; t.__vis = e.isIntersecting && e.intersectionRatio >= 0.4;
        if (t.__vis) { var go = function () { load(t); play(t); }; if (t.__ld) go(); else (W.requestIdleCallback || function (f) { setTimeout(f, 250); })(go, { timeout: 1500 }); }
        else pause(t);
      });
    }, { threshold: [0, 0.4, 0.7] });
    var start = function () { tiles.forEach(function (t) { io.observe(t); }); };
    if (D.readyState === 'complete') setTimeout(start, 200); else W.addEventListener('load', function () { setTimeout(start, 200); });
    D.addEventListener('visibilitychange', function () { tiles.forEach(function (t) { if (D.hidden) pause(t); else if (t.__vis) play(t); }); });
  }

  // swipe dots (phones)
  var track = D.querySelector('.lv-track'), dots = D.querySelector('.lv-dots');
  if (track && dots) {
    tiles.forEach(function (t, i) { var d = D.createElement('i'); if (!i) d.className = 'on'; dots.appendChild(d); });
    var raf = 0;
    track.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var max = track.scrollWidth - track.clientWidth, idx = max > 0 ? Math.round(track.scrollLeft / max * (tiles.length - 1)) : 0;
        [].forEach.call(dots.children, function (d, i) { d.classList.toggle('on', i === idx); });
      });
    }, { passive: true });
  }
})();
