import { icon, list, flow, cta, keep } from '../partials/util.mjs';
import { serviceVisual } from '../partials/visuals.mjs';
import { contact } from '../partials/contact.mjs';
import { services } from '../data/services.mjs';

const preselect = { booking: 'booking', reminders: 'reminders', answers: 'communication', followup: 'follow-up', confirmations: 'confirmations' };

const crumbs = (page, last) => `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a class="ka-link" href="${page.home}">Home</a></li>${last ? `<li><a class="ka-link" href="${page.link('services/')}">Services</a></li><li aria-current="page">${last}</li>` : '<li aria-current="page">Services</li>'}</ol></nav>`;

export const servicePage = (s) => (page, site) => {
  const next = services[(services.indexOf(s) + 1) % services.length];
  return `<section class="ka-section service-hero" aria-labelledby="service-title">
  <div class="ka-wrap">
    ${crumbs(page, s.short)}
    <div class="service-hero__top">
      <h1 class="t-display" id="service-title">${keep(s.headline)}</h1>
      <div>
        <p class="t-lead">${s.lead}</p>
        ${cta(page)}
      </div>
    </div>
    <div class="ka-fit" data-flow>${flow(s.flow)}</div>
  </div>
</section>

<section class="ka-section features" data-theme="dark" aria-labelledby="features-title">
  <div class="ka-wrap features__grid">
    <div>
      <h2 class="t-title" id="features-title">${keep(s.name)}</h2>
      <p class="t-lead">${s.benefit}</p>
      <ul class="marks">${list(s.features, (f) => `<li>${f}</li>`)}</ul>
    </div>
    <div class="features__view" data-theme="light">${serviceVisual(s.visual)}</div>
  </div>
</section>

<section class="ka-section" aria-labelledby="split-title">
  <div class="ka-wrap">
    <div class="ka-head"><h2 class="t-title" id="split-title">What it handles, and what stays with your team</h2></div>
    <div class="split">
      <div data-by="system"><h3 class="ka-flow__by">Automated</h3><ul>${list(s.handled, (x) => `<li>${x}</li>`)}</ul></div>
      <div data-by="person"><h3 class="ka-flow__by">Your team</h3><ul>${list(s.kept, (x) => `<li>${x}</li>`)}</ul></div>
    </div>
  </div>
</section>

<section class="ka-section faq" aria-labelledby="faq-title">
  <div class="ka-wrap faq__grid">
    <h2 class="t-title" id="faq-title">Questions clinics ask us</h2>
    <div>
      ${list(s.faq, ([q, a]) => `<details><summary><h3 class="t-subheading">${q}</h3>${icon('chevron')}</summary><p>${a}</p></details>`)}
      <p class="faq__next">Next solution: <a class="ka-link" href="${page.link(`services/${next.slug}/`)}">${next.name}</a></p>
    </div>
  </div>
</section>

${contact(page, site, { title: 'See how this would work at your clinic', preselect: preselect[s.visual] })}`;
};

export const servicesIndex = (page, site) => `<section class="ka-section service-hero" aria-labelledby="service-title">
  <div class="ka-wrap">
    ${crumbs(page)}
    <div class="service-hero__top">
      <h1 class="t-display" id="service-title">AI automation for dental practices</h1>
      <div><p class="t-lead">Each system works on its own, and they work better together. Pick the task your front desk would hand over first.</p></div>
    </div>
    <div class="ka-fit"><div class="ka-services services-five">
      ${list(services, (s) => `<a class="ka-service" href="${page.link(`services/${s.slug}/`)}">${icon(s.icon, true)}<h2 class="t-heading">${keep(s.name)}</h2><p class="t-body">${s.benefit}</p><span class="ka-service__more">See how it works${icon('arrow')}</span></a>`)}
    </div></div>
  </div>
</section>

${contact(page, site)}`;
