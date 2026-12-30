import { icon, list, flow, cta, keep } from '../partials/util.mjs';
import { heroStage, pixelField, scene, serviceVisual, system } from '../partials/visuals.mjs';
import { contact } from '../partials/contact.mjs';
import { services } from '../data/services.mjs';
import { problems, steps, commitments, heroFlow } from '../data/home.mjs';

const hero = (page) => `<section class="ka-section hero" data-theme="light-blue" aria-labelledby="hero-title">
  ${pixelField()}
  <div class="ka-wrap">
    <div class="hero__top">
      <div class="hero__text">
        <h1 class="t-display" id="hero-title"><span data-headline>Fill the chair.</span> <span data-headline>Free the front desk.</span></h1>
        <p class="t-lead" data-hero>We build AI assistants for dental clinics. They book appointments, send WhatsApp reminders and follow up with patients, so your team doesn’t have to.</p>
        <div class="actions" data-hero>
          ${cta(page)}
          <a class="ka-btn ka-btn--secondary" href="#services">Explore our solutions</a>
        </div>
      </div>
      <div class="hero__stage" data-hero>${heroStage()}</div>
    </div>
    <p class="hero__hint t-small" data-hero>An example conversation. Select a step to see what happens.</p>
    <div class="ka-fit" id="hero-flow">
      ${flow(heroFlow, { inner: (i, title) => `<button class="flow-step" type="button" data-go="${i + 1}" aria-pressed="${i === 4}" aria-label="Show step ${i + 1}: ${title}"></button><i class="flow-bar" aria-hidden="true"></i>` })}
      <p class="flow-now" aria-hidden="true"></p>
    </div>
  </div>
</section>`;

const problem = () => `<section class="ka-section" id="problems" aria-labelledby="problems-title">
  <div class="ka-wrap">
    <div class="ka-head ka-head--split">
      <h2 class="t-title" id="problems-title" data-rise>Your team should be caring for patients, not chasing appointments</h2>
      <p class="t-lead" data-rise>An ordinary Tuesday at a busy front desk. How much of it looks like yours?</p>
    </div>
    <ol class="day">
      ${list(problems, ([time, art, title, text]) => `<li data-day><time>${time}</time><div><h3 class="t-heading">${title}</h3><p>${text}</p></div>${scene(art)}</li>`)}
    </ol>
  </div>
</section>`;

const solutions = (page) => `<section class="ka-section solutions" id="services" aria-labelledby="services-title">
  <div class="ka-wrap">
    <div class="ka-head">
      <h2 class="t-title" id="services-title" data-rise>Automation built around your dental practice</h2>
      <p class="t-lead" data-rise>Five systems that take over the messages, reminders and lists. Start with the one that costs you the most time.</p>
    </div>
    <div class="deck">
      ${list(services, (s, i) => `<article class="sheet" style="--i:${i}">
        <div class="sheet__text">
          <h3 class="t-heading">${icon(s.icon)}<span>${keep(s.name)}</span></h3>
          <p class="t-lead">${s.benefit}</p>
          <details class="sheet__features" open><summary>What it does${icon('chevron')}</summary><ul class="marks">${list(s.features, (f) => `<li>${f}</li>`)}</ul></details>
          <a class="more" href="${page.link(`services/${s.slug}/`)}">Explore solution<span class="sr">: ${s.name}</span>${icon('arrow')}</a>
        </div>
        <div class="sheet__view">${serviceVisual(s.visual)}</div>
      </article>`)}
    </div>
    <div class="next-step" data-rise>
      <p class="t-heading">Not sure which one comes first? We’ll work it out together on the call.</p>
      ${cta(page)}
    </div>
  </div>
</section>`;

const process = () => `<section class="ka-section process" data-theme="dark" id="how-it-works" aria-labelledby="process-title">
  <div class="ka-wrap">
    <div class="ka-head">
      <h2 class="t-title" id="process-title" data-rise>From manual workflows to working automation</h2>
      <p class="t-lead" data-rise>Four steps. You don’t need to be technical for any of them.</p>
    </div>
    <ol class="stairs">
      ${list(steps, ([by, title, text, get], i) => `<li data-by="${by}" style="--n:${i}"><span class="t-numeral" aria-hidden="true">${i + 1}</span><h3 class="t-heading">${title}</h3><p>${text}</p><p class="stairs__get"><strong>You get</strong>${get}</p></li>`)}
    </ol>
  </div>
</section>`;

const about = () => `<section class="ka-section about" id="about" aria-labelledby="about-title">
  <div class="ka-wrap">
    <div class="about__top">
      <div class="about__text">
        <h2 class="t-title" id="about-title" data-rise>We help dental clinics work smarter through practical automation</h2>
        <div class="about__copy" data-rise>
          <p>Good clinics lose hours to work that has nothing to do with teeth: typing the same reminder, chasing a reply, moving a booking for the third time. This agency exists to take that work off the front desk.</p>
          <p>We focus on dental clinics because the details matter. A root canal isn’t a cleaning, a nervous patient needs a person, and an empty chair at eleven can’t be sold at noon.</p>
          <p>So we begin with how your clinic runs, not with a tool. We automate the parts that repeat, keep people where people are needed, and judge the result by what changes at your front desk.</p>
        </div>
      </div>
      <figure class="about__system">
        ${system()}
        <figcaption class="t-small">What sits behind one booking. Your team stays in the loop wherever it matters.</figcaption>
      </figure>
    </div>
    <dl class="promises">
      ${list(commitments, ([t, d]) => `<div data-promise><dt class="t-subheading">${t}</dt><dd>${d}</dd></div>`)}
    </dl>
  </div>
</section>`;

export const homePage = (page, site) => [hero(page), problem(), solutions(page), process(), about(), contact(page, site)].join('\n\n');
