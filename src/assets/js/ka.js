/* Khalid Aziz: behaviour for the header, and the GSAP entrances.
   Plain script, no dependencies of its own. The motion functions need gsap on the page
   (and ScrollTrigger for reveal); without it, or with reduced motion on, content is simply there. */
(function () {
  'use strict';
  var STILL = '(prefers-reduced-motion: reduce)';
  var MOVES = '(prefers-reduced-motion: no-preference)';

  function header(el) {
    if (!el || el.dataset.ready) return;
    el.dataset.ready = '1';
    var btn = el.querySelector('.ka-menu');
    function set(open) {
      el.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }
    if (btn) {
      btn.addEventListener('click', function () { set(!el.hasAttribute('data-open')); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && el.hasAttribute('data-open')) { set(false); btn.focus(); }
      });
      el.querySelectorAll('.ka-nav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    }
    function scrolled() { el.toggleAttribute('data-scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', scrolled, { passive: true });
    scrolled();
  }

  /* Runs make() only while motion is allowed; gsap puts everything back if the setting changes. */
  function whenAllowed(make) {
    if (!window.gsap) return null;
    var mm = window.gsap.matchMedia();
    mm.add(MOVES, make);
    return mm;
  }

  /* Headline: words rise into place. Urdu fades in whole, because Nastaliq words overlap and would be clipped. */
  function headline(el) {
    return whenAllowed(function () {
      if (el.closest('[lang="ur"]')) { window.gsap.from(el, { autoAlpha: 0, duration: 0.7, ease: 'power3.out' }); return; }
      var text = el.textContent;
      el.innerHTML = '';
      var inner = text.trim().split(/\s+/).map(function (w, i) {
        if (i) el.appendChild(document.createTextNode(' '));
        var o = document.createElement('span'), n = document.createElement('span');
        o.style.cssText = 'display:inline-block;overflow:clip;overflow-clip-margin:.12em;vertical-align:top';
        n.style.display = 'inline-block'; n.textContent = w; o.appendChild(n); el.appendChild(o);
        return n;
      });
      window.gsap.from(inner, { yPercent: 130, duration: 0.7, ease: 'power3.out', stagger: 0.04 });
      return function () { el.textContent = text; };
    });
  }

  /* Flow: the segments slide in along their own cut, in the order the work happens. */
  function flow(el) {
    return whenAllowed(function () {
      var from = getComputedStyle(el).direction === 'rtl' ? 40 : -40;
      window.gsap.from(el.children, { x: from, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.12 });
    });
  }

  /* Section content: one short rise the first time it scrolls into view. */
  function reveal(items) {
    return whenAllowed(function () {
      window.gsap.utils.toArray(items).forEach(function (it) {
        window.gsap.from(it, { y: 24, autoAlpha: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: window.ScrollTrigger ? { trigger: it, start: 'top 85%', once: true } : undefined });
      });
    });
  }

  window.KhalidAziz = { header: header, headline: headline, flow: flow, reveal: reveal, reducedMotion: function () { return window.matchMedia(STILL).matches; } };
  function start() { document.querySelectorAll('.ka-header').forEach(header); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
