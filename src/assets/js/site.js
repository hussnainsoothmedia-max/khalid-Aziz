/* Page behaviour: the hero example, section entrances and the current link in the menu.
   Runs after gsap, ScrollTrigger and ka.js. Every page works without it. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const gsap = window.gsap;
  if (gsap && window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  const canMove = () => Boolean(gsap) && !still.matches;

  /* Hero example ------------------------------------------------------------ */
  const stage = $('.stage');
  const WHEN = ['Tuesday, 9:40 pm', 'Tuesday, 9:40 pm', 'Tuesday, 9:41 pm', 'Wednesday, 2:30 pm', 'Thursday, 2:30 pm'];
  let player = null;

  // On small screens the strip has no room for words, so the current step is written below it
  function caption(li) {
    $('.flow-now').replaceChildren(...['strong', 'p'].map((from) => {
      const line = document.createElement(from === 'strong' ? 'strong' : 'span');
      line.style.display = 'block';
      line.textContent = $(from, li).textContent;
      return line;
    }));
  }

  function show(step) {
    stage.dataset.step = step;
    $('[data-when]', stage).textContent = WHEN[step - 1];
    $$('.bubble', stage).forEach((b) => b.classList.toggle('is-later', Number(b.dataset.at) > step));
    $$('.flow-step').forEach((b) => {
      const on = Number(b.dataset.go) === step;
      b.setAttribute('aria-pressed', String(on));
      b.parentElement.toggleAttribute('data-live', on);
      if (on) caption(b.parentElement);
    });
  }

  function play() {
    // Five steps in under five seconds, once. After that the visitor drives.
    player = gsap.timeline({ onComplete: () => { player = null; } });
    for (let i = 1; i <= 5; i++) {
      const bar = $(`.flow-step[data-go="${i}"]`).nextElementSibling;
      player.call(show, [i]).fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.95, ease: 'none', clearProps: 'transform' });
    }
  }

  function stop() {
    if (!player) return;
    player.kill();
    player = null;
    gsap.set('.flow-bar', { clearProps: 'transform' });
  }

  if (stage) {
    $('#hero-flow').classList.add('is-on');
    $$('.flow-step').forEach((b) => b.addEventListener('click', () => { stop(); show(Number(b.dataset.go)); }));
    show(canMove() ? 1 : 5);
  }

  // Phones start with the feature lists folded, so the five services stay easy to scan
  if (matchMedia('(max-width: 640px)').matches) $$('.sheet__features').forEach((d) => { d.open = false; });

  /* Entrances ----------------------------------------------------------------- */
  document.documentElement.classList.add('is-ready');
  if (canMove()) {
    const ease = 'power3.out';
    const headlines = $$('[data-headline]');
    if (headlines.length) {
      headlines.forEach((line) => window.KhalidAziz.headline(line));
      gsap.from('[data-hero]', { y: 16, autoAlpha: 0, duration: 0.7, ease, stagger: 0.08, delay: 0.15, clearProps: 'all' });
      window.KhalidAziz.flow($('#hero-flow .ka-flow'));
      // the loose squares settle into the grid
      gsap.from('.field rect', { x: () => gsap.utils.random(-90, -20), y: () => gsap.utils.random(-50, 50), opacity: 0, duration: 1.2, ease, stagger: { amount: 0.4, from: 'random' } });
      gsap.delayedCall(1.3, play);
    }
    const serviceFlow = $('[data-flow] .ka-flow');
    if (serviceFlow) window.KhalidAziz.flow(serviceFlow);

    window.KhalidAziz.reveal('[data-rise]');

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const when = (trigger, start = 'top 80%') => ({ trigger, start, once: true });

      // Each hour of the day draws its own scene
      $$('[data-day]').forEach((row) => gsap.from($$('.scene > *', row), { autoAlpha: 0, x: -12, duration: 0.5, ease, stagger: 0.05, scrollTrigger: when(row) }));

      // Sheets: the messages and entries arrive in order
      $$('.sheet').forEach((sheet) => {
        const parts = $$('.note, .panel, .routes li > p, .track__when', sheet);
        gsap.from(parts, { autoAlpha: 0, y: 16, duration: 0.5, ease, stagger: 0.08, scrollTrigger: when(sheet, 'top 65%') });
      });

      // Commitments
      gsap.from('[data-promise]', { autoAlpha: 0, y: 24, duration: 0.7, ease, stagger: 0.08, scrollTrigger: when('.promises', 'top 85%') });

      // The system: nodes appear in the order a booking travels through them
      if ($('.system')) {
        const order = ['.n1', '.n2', '.n3', '.n5', '.n4', '.n6', '.n8', '.n7'].map((c) => $(c));
        gsap.from(order, { autoAlpha: 0, scale: 0.94, duration: 0.5, ease, stagger: 0.12, scrollTrigger: when('.system', 'top 75%') });
      }
    });

    // The staircase climbs with the scroll on wide screens, and simply arrives on narrow ones
    if ($('.stairs')) {
      mm.add('(min-width: 1001px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('.stairs li', { yPercent: 45, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: '.stairs', start: 'top bottom', end: 'top 45%', scrub: 0.6 } });
      });
      mm.add('(max-width: 1000px) and (prefers-reduced-motion: no-preference)', () => {
        $$('.stairs li').forEach((li) => gsap.from(li, { autoAlpha: 0, x: -24, duration: 0.7, ease, scrollTrigger: { trigger: li, start: 'top 88%', once: true } }));
      });
    }
    // Fonts change heights, so measure again once they're in
    document.fonts?.ready.then(() => window.ScrollTrigger.refresh());
  }

  /* Menu: mark the section being read, and close when tapping elsewhere ---------- */
  const spies = $$('.ka-nav a[data-spy]').filter((a) => a.getAttribute('href').startsWith('#'));
  if ($('.hero') && 'IntersectionObserver' in window) {
    const mark = (id) => spies.forEach((a) => (a.dataset.spy === id ? a.setAttribute('aria-current', id === 'top' ? 'page' : 'true') : a.removeAttribute('aria-current')));
    const io = new IntersectionObserver((seen) => seen.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      mark(spies.some((a) => a.dataset.spy === id) ? id : 'top');
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach((s) => io.observe(s));
  }
  const head = $('.ka-header');
  document.addEventListener('click', (e) => {
    if (head?.hasAttribute('data-open') && !head.contains(e.target)) $('.ka-menu', head).click();
  });
})();
