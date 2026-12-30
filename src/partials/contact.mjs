import { esc, icon, pixels, missing } from './util.mjs';

const field = ({ id, label, type = 'text', autocomplete, inputmode, optional, hint }) => `<div class="ka-field">
  <label for="${id}">${label}${optional ? ' <span>(optional)</span>' : ''}</label>
  <input id="${id}" name="${id}" type="${type}" autocomplete="${autocomplete}"${inputmode ? ` inputmode="${inputmode}"` : ''}${optional ? '' : ' required'}${hint ? ` aria-describedby="${id}-note"` : ''}>
  <p class="ka-field__note" id="${id}-note"${hint ? ` data-hint="${esc(hint)}"` : ' hidden'}>${hint || ''}</p>
</div>`;

const choices = [
  ['booking', 'Appointment booking'],
  ['reminders', 'WhatsApp reminders'],
  ['communication', 'Patient questions'],
  ['follow-up', 'Follow-ups'],
  ['confirmations', 'Confirmations'],
  ['unsure', 'Not sure yet'],
];

export const contact = (page, site, { title, lead, preselect } = {}) => {
  const { email, whatsapp } = site.contact;
  const talk = email ? `mailto:${esc(email)}` : whatsapp ? `https://wa.me/${whatsapp}` : null;
  return `<section class="ka-section contact" data-theme="light-blue" id="contact" aria-labelledby="contact-title">
  <div class="ka-wrap ka-booking">
    <div class="ka-booking__text">
      <h2 class="t-title" id="contact-title">${title || 'Ready to stop managing every appointment by hand?'}</h2>
      <p class="t-lead">${lead || 'Let’s find the repetitive tasks slowing your practice down, and build a system that gives your team more time for patients.'}</p>
      <ul class="ka-booking__list">
        <li>${icon('check')}<span>You show us how bookings and reminders work today.</span></li>
        <li>${icon('check')}<span>We tell you which tasks are worth automating, and which aren’t.</span></li>
        <li>${icon('check')}<span>You leave with a clear next step, whether or not you hire us.</span></li>
      </ul>
      ${site.bookingUrl ? `<p>Already know a good time? <a class="ka-link" href="${esc(site.bookingUrl)}">Choose a slot in our calendar</a></p>` : ''}
      <div class="ka-booking__other contact__talk">
        <p class="t-label">Rather not fill in a form?</p>
        ${talk ? `<a class="ka-btn ka-btn--secondary" href="${talk}">Talk to our team</a>` : `<p>Talk to our team directly. ${missing('Email and WhatsApp')}</p>`}
      </div>
    </div>
    <div class="form-card">
      <form class="ka-fit" id="contact-form" method="post"${site.formEndpoint ? ` action="${esc(site.formEndpoint)}"` : ''} novalidate data-endpoint="${esc(site.formEndpoint || '')}" data-email="${esc(email || '')}">
        <div class="ka-form">
          ${field({ id: 'name', label: 'Full name', autocomplete: 'name' })}
          ${field({ id: 'clinic', label: 'Dental clinic name', autocomplete: 'organization' })}
          ${field({ id: 'email', label: 'Business email', type: 'email', autocomplete: 'email' })}
          ${field({ id: 'whatsapp', label: 'WhatsApp number', type: 'tel', autocomplete: 'tel', hint: 'With country code, such as +44 or +1.' })}
          <div data-wide>${field({ id: 'website', label: 'Website', autocomplete: 'url', inputmode: 'url', optional: true })}</div>
          <fieldset class="choices" data-wide id="automate" aria-describedby="automate-note">
            <legend>What would you like to automate?</legend>
            <div class="choices__grid">
              ${choices.map(([v, l]) => `<label><input type="checkbox" name="automate" value="${v}"${preselect === v ? ' checked' : ''}><span>${l}</span></label>`).join('\n              ')}
            </div>
            <p class="ka-field__note" id="automate-note" data-hint="Choose as many as you like.">Choose as many as you like.</p>
          </fieldset>
          <div class="trap" aria-hidden="true"><label for="company_fax">Leave this empty</label><input id="company_fax" name="company_fax" tabindex="-1" autocomplete="off"></div>
          <div class="form-end" data-wide>
            <noscript><p>This form needs JavaScript. Please turn it on, or contact us directly.</p></noscript>
            <button class="ka-btn ka-btn--primary" type="submit"><span data-label>Book your free strategy call</span>${pixels}</button>
            <p class="t-small">We use these details only to reply to you. <a class="ka-link" href="${page.link('privacy/')}">Privacy policy</a></p>
          </div>
        </div>
      </form>
      <div class="form-result" id="form-result" role="status" tabindex="-1"></div>
    </div>
  </div>
</section>`;
};
