/* Contact form: checks the fields, sends JSON to the endpoint in site.config.mjs,
   and never says "sent" unless the server answered with success. */
(() => {
  'use strict';
  const form = document.getElementById('contact-form');
  if (!form) return;
  const result = document.getElementById('form-result');
  const button = form.querySelector('[type="submit"]');
  const label = button.querySelector('[data-label]');
  const idle = label.textContent;
  const fields = ['name', 'clinic', 'email', 'whatsapp', 'website'];
  const input = (id) => form.elements[id];
  const value = (id) => input(id).value.trim();

  const rules = {
    name: (v) => (v.length < 2 ? 'Enter your full name.' : ''),
    clinic: (v) => (v.length < 2 ? 'Enter the name of your clinic.' : ''),
    email: (v) => (!v ? 'Enter your business email.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check this email. It should look like name@clinic.com.'),
    whatsapp: (v) => {
      const digits = v.replace(/\D/g, '');
      if (!v) return 'Enter your WhatsApp number.';
      if (/[^\d\s()+.-]/.test(v)) return 'Use numbers only, starting with your country code.';
      if (!/^(\+|00)/.test(v)) return 'Add your country code, such as +44 or +1.';
      return digits.length < 9 || digits.length > 17 ? 'Check the length of this number.' : '';
    },
    website: (v) => (!v || /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(v) ? '' : 'Check this address. It should look like yourclinic.com.'),
  };

  function note(el, box, message) {
    const p = document.getElementById(`${el.id}-note`);
    box.toggleAttribute('data-invalid', Boolean(message));
    p.textContent = message || p.dataset.hint || '';
    p.hidden = !p.textContent;
    if (message) {
      const i = document.createElement('span');
      i.className = 'ka-icon ka-icon--alert';
      i.setAttribute('aria-hidden', 'true');
      p.prepend(i);
    }
    if (el.tagName === 'FIELDSET') return;
    message ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid');
    p.hidden ? el.removeAttribute('aria-describedby') : el.setAttribute('aria-describedby', p.id);
  }

  function check(id) {
    const message = rules[id](value(id));
    note(input(id), input(id).closest('.ka-field'), message);
    return !message;
  }
  const group = document.getElementById('automate');
  const boxes = [...group.querySelectorAll('input')];
  const chosen = () => boxes.filter((b) => b.checked);
  function checkGroup() {
    const ok = chosen().length > 0;
    note(group, group, ok ? '' : 'Choose at least one. “Not sure yet” is fine.');
    return ok;
  }

  // A message that appears mid-click would push the button away from the pointer and lose the click,
  // so while the pointer is down the check waits for it to come up.
  let pressing = false;
  addEventListener('pointerdown', () => { pressing = true; }, true);
  ['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, () => { pressing = false; }, true));
  const settled = (fn) => (pressing ? ['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, () => setTimeout(fn), { once: true })) : fn());

  // Errors appear after leaving a field, and clear while it is being fixed
  fields.forEach((id) => {
    input(id).addEventListener('blur', () => value(id) && settled(() => check(id)));
    input(id).addEventListener('input', () => input(id).hasAttribute('aria-invalid') && check(id));
  });
  group.addEventListener('change', () => group.hasAttribute('data-invalid') && checkGroup());

  const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' });
  function say(tone, title, body, extra) {
    const h = el('h3', 't-heading');
    const i = el('span', `ka-icon ka-icon--${tone === 'success' ? 'check' : 'alert'}`);
    i.setAttribute('aria-hidden', 'true');
    h.append(i, title);
    result.dataset.tone = tone;
    result.replaceChildren(h, el('p', '', body), ...(extra ? [extra] : []));
    result.focus({ preventScroll: true });
    result.scrollIntoView({ block: 'nearest' });
  }

  function byEmail(data) {
    if (!form.dataset.email) return null;
    const text = [`Name: ${data.name}`, `Clinic: ${data.clinic}`, `Email: ${data.email}`, `WhatsApp: ${data.whatsapp}`, data.website && `Website: ${data.website}`, `Would like to automate: ${data.automateLabels.join(', ')}`].filter(Boolean).join('\n');
    const a = el('a', 'ka-btn ka-btn--secondary', 'Send it by email instead');
    a.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Strategy call request')}&body=${encodeURIComponent(text)}`;
    return a;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    result.replaceChildren();
    const bad = [...fields.filter((id) => !check(id)).map(input), ...(checkGroup() ? [] : [boxes[0]])];
    if (bad.length) { bad[0].focus(); return; }

    const data = Object.fromEntries(fields.map((id) => [id, value(id)]));
    data.automate = chosen().map((b) => b.value);
    data.automateLabels = chosen().map((b) => b.nextElementSibling.textContent);
    data.page = location.href;

    if (!form.dataset.endpoint) {
      say('problem', 'Nothing was sent', 'Your details look right, but this form isn’t connected to an inbox yet.', byEmail(data));
      return;
    }
    button.disabled = true;
    label.textContent = 'Sending…';
    try {
      // A filled trap field means a bot. The server gets the flag and can drop it.
      if (form.elements.company_fax.value) data.trap = true;
      const res = await fetch(form.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.hidden = true;
      say('success', 'Request sent', `Thank you, ${data.name.split(/\s+/)[0]}. We’ll reply to ${data.email} to agree a time for your call.`);
    } catch (err) {
      console.error('Contact form:', err);
      say('problem', 'That didn’t go through', 'Your details are still in the form. Check your connection and try again.', byEmail(data));
    } finally {
      button.disabled = false;
      label.textContent = idle;
    }
  });
})();
