export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const icon = (name, large) => `<span class="ka-icon ka-icon--${name}${large ? ' ka-icon--large' : ''}" aria-hidden="true"></span>`;
export const pixels = '<span class="ka-px" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
export const list = (items, fn) => items.map(fn).join('\n');

/* Keeps "follow-up" from breaking at its hyphen inside large headings */
export const keep = (s) => s.replace('follow-up', '<span class="keep">follow-up</span>');

export const CTA = 'Book a free strategy call';
export const cta = (page, extra = '') => `<a class="ka-btn ka-btn--primary${extra}" href="${page.contact}">${CTA}${pixels}</a>`;

/* A business detail that hasn't been supplied. Visible on purpose, never a dead link. */
export const missing = (what) => `<span class="todo">${esc(what)}: to be added</span>`;

export const flow = (steps, { attrs = '', inner = () => '' } = {}) => `<ol class="ka-flow"${attrs}>
${list(steps, ([by, title, line], i) => `  <li data-by="${by}"><span class="ka-flow__by">${by === 'person' ? 'Person' : 'Automated'}</span><strong class="t-subheading">${title}</strong><p>${line}</p>${inner(i, title)}</li>`)}
</ol>`;
