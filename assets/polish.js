/* Polish layer: the video's big play button and a gentle rise-in for sections. Everything works without this file. */
(function () {
  'use strict';
  var d = document;

  /* big play button on the video; the video keeps its own controls once it starts */
  var frames = [].slice.call(d.querySelectorAll('.vframe'));
  frames.forEach(function (f) {
    var v = f.querySelector('video'), b = f.querySelector('.vplay');
    if (!v || !b) return;
    b.hidden = false;
    v.removeAttribute('controls');
    b.addEventListener('click', function () {
      v.setAttribute('controls', '');
      b.hidden = true;
      var p = v.play();
      if (p && p.catch) p.catch(function () { /* the phone asked for another tap: the controls are showing */ });
    });
    v.addEventListener('ended', function () { b.hidden = false; v.removeAttribute('controls'); try { v.currentTime = 0; v.load(); } catch (e) {} });
  });

  /* sections rise in once as they scroll into view; anything already on screen shows at once */
  var items = [].slice.call(d.querySelectorAll('main > section, main > .dl-group'));
  if (!items.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var vh = window.innerHeight || 800;
  items.forEach(function (el) {
    if (el.getBoundingClientRect().top < vh * 0.9) return;
    el.classList.add('rv');
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  d.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  /* safety: nothing stays hidden if the observer never fires (print, background tab, anchor jump) */
  setTimeout(function () { d.querySelectorAll('.rv:not(.in-view)').forEach(function (el) { el.classList.add('in-view'); }); }, 6000);
  window.addEventListener('beforeprint', function () { d.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in-view'); }); });
  window.addEventListener('hashchange', function () { d.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in-view'); }); });
})();
