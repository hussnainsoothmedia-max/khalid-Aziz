/* Starting drafts. They describe what this website does today and must be checked by a lawyer
   in the markets the business sells to before launch. */
import { missing, esc } from '../partials/util.mjs';

const doc = (title, updated, body) => `<section class="ka-section legal" aria-labelledby="legal-title">
  <div class="ka-wrap">
    <h1 class="t-title" id="legal-title">${title}</h1>
    <p class="t-small">Last updated ${updated}</p>
    <div class="legal__body">${body}</div>
  </div>
</section>`;
const who = (site) => `<p>${site.legal.entity ? esc(site.legal.entity) : missing('Registered business name')}<br>${site.legal.address ? esc(site.legal.address) : missing('Business address')}<br>${site.contact.email ? `<a class="ka-link" href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a>` : missing('Email')}</p>`;

export const privacy = (page, site) => doc('Privacy policy', site.legal.updated, `
<h2 class="t-subheading">Who we are</h2>
<p>This website is run by ${esc(site.name)}, an AI automation agency for dental clinics.</p>
${who(site)}
<h2 class="t-subheading">What we collect</h2>
<p>When you send the contact form we receive the details you type in: your name, clinic name, business email, WhatsApp number, website if you give one, and the tasks you’d like to automate.</p>
<p>This website doesn’t use advertising or analytics cookies.</p>
<h2 class="t-subheading">Why we use it</h2>
<p>We use your details to reply to you, arrange a call and prepare a proposal if you ask for one. We don’t sell them.</p>
<h2 class="t-subheading">Please don’t send patient information</h2>
<p>The contact form is for clinics, not patients. Don’t include names, records or any health information about your patients.</p>
<h2 class="t-subheading">Who else sees it</h2>
<p>Your details pass through the services that host this website and deliver the form to us. ${missing('List of providers')}</p>
<h2 class="t-subheading">How long we keep it</h2>
<p>${missing('Retention period')}</p>
<h2 class="t-subheading">Your rights</h2>
<p>You can ask to see, correct or delete the details we hold about you. Depending on where you live, laws such as the UK GDPR, Canada’s PIPEDA, the Australian Privacy Act or US state law may give you further rights. Write to us at the address above.</p>`);

export const terms = (page, site) => doc('Terms and conditions', site.legal.updated, `
<h2 class="t-subheading">About these terms</h2>
<p>These terms cover the use of this website. Work we do for a clinic is covered by a separate written agreement.</p>
${who(site)}
<h2 class="t-subheading">What this website is for</h2>
<p>The pages here describe our services in general terms. The conversations, names and appointments shown are examples, not real patients or client results.</p>
<h2 class="t-subheading">No clinical or legal advice</h2>
<p>Nothing here is medical, dental or legal advice. Rules on patient messages and health data differ by country and state. Your clinic is responsible for the rules that apply to it, and we’ll help you plan for them.</p>
<h2 class="t-subheading">Our content</h2>
<p>The text, design and logo belong to ${esc(site.name)} unless we say otherwise. WhatsApp is a trademark of its owner. We are not affiliated with it.</p>
<h2 class="t-subheading">Liability</h2>
<p>We work to keep this website accurate and available, but we can’t promise it will always be either. Nothing in these terms limits liability where the law doesn’t allow it.</p>
<h2 class="t-subheading">Governing law</h2>
<p>${missing('Country or state whose law applies')}</p>`);

export const notFound = (page) => `<section class="ka-section legal" aria-labelledby="nf-title">
  <div class="ka-wrap">
    <h1 class="t-title" id="nf-title">This page has moved or never existed</h1>
    <p class="t-lead">Try the <a class="ka-link" href="${page.home}">homepage</a>, or go straight to <a class="ka-link" href="${page.link('services/')}">our services</a>.</p>
  </div>
</section>`;
