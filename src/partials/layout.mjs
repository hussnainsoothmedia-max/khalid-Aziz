import { esc, icon, pixels, missing, CTA, list } from './util.mjs';
import { services } from '../data/services.mjs';

const brand = (page, suffix = '') => `<a class="ka-brand" href="${page.home}" aria-label="Khalid Aziz, home"><img src="${page.asset(`img/mark${suffix}.webp`)}" alt="" width="480" height="191"><img src="${page.asset(`img/wordmark${suffix}.webp`)}" alt="" width="720" height="72"></a>`;

const header = (page) => {
  const here = (id) => (page.current === id ? ' aria-current="page"' : '');
  return `<header class="ka-header" data-theme="light">
  <div class="ka-header__bar">
    ${brand(page)}
    <div class="ka-header__drop" id="site-menu">
      <nav class="ka-nav" aria-label="Main">
        <a href="${page.home}"${here('home')} data-spy="top">Home</a>
        <a href="${page.section('services')}"${here('services')} data-spy="services">Services</a>
        <a href="${page.section('how-it-works')}" data-spy="how-it-works">How it works</a>
        <a href="${page.section('about')}" data-spy="about">About</a>
        <a href="${page.contact}" data-spy="contact">Contact</a>
      </nav>
    </div>
    <a class="ka-btn ka-btn--primary ka-btn--small" href="${page.contact}"><span class="only-wide">${CTA}</span><span class="only-narrow">Book a free call</span></a>
    <button class="ka-menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-menu">${icon('menu')}${icon('close')}</button>
  </div>
</header>`;
};

export const channels = (site) => ({
  email: site.contact.email ? `<a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a>` : missing('Email'),
  whatsapp: site.contact.whatsapp ? `<a href="https://wa.me/${site.contact.whatsapp}">WhatsApp +${site.contact.whatsapp}</a>` : missing('WhatsApp'),
});

const footer = (page, site) => `<footer class="ka-footer" data-theme="dark">
  <div class="ka-footer__grid">
    <div>
      ${brand(page, '-reversed')}
      <p class="t-body footer-about">AI assistants and automated workflows for dental clinics: booking, reminders, patient messages and follow-up.</p>
      <a class="ka-btn ka-btn--primary" href="${page.contact}">${CTA}${pixels}</a>
    </div>
    <div>
      <h2>Site</h2>
      <ul>
        <li><a href="${page.home}">Home</a></li>
        <li><a href="${page.section('how-it-works')}">How it works</a></li>
        <li><a href="${page.section('about')}">About</a></li>
        <li><a href="${page.contact}">Contact</a></li>
      </ul>
    </div>
    <div>
      <h2>Services</h2>
      <ul>
        ${list(services, (s) => `<li><a href="${page.link(`services/${s.slug}/`)}">${s.short}</a></li>`)}
      </ul>
    </div>
    <div>
      <h2>Contact</h2>
      <ul>
        <li>${channels(site).email}</li>
        <li>${channels(site).whatsapp}</li>
        ${list(Object.entries(site.social), ([n, url]) => `<li>${url ? `<a href="${esc(url)}" rel="me noopener">${n}</a>` : missing(n)}</li>`)}
      </ul>
    </div>
  </div>
  <div class="ka-footer__end">
    <span>© ${new Date().getFullYear()} ${esc(site.name)}</span>
    <span class="footer-legal"><a class="ka-link" href="${page.link('privacy/')}">Privacy policy</a><a class="ka-link" href="${page.link('terms/')}">Terms and conditions</a></span>
  </div>
</footer>`;

export function layout(page, site, body) {
  const abs = site.url ? `${site.url}/${page.path}` : null;
  const image = site.url ? `${site.url}/assets/img/og.png` : null;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
${page.preview ? `<meta name="claude:search" content="${esc(page.description)}">\n` : ''}<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">\n' : ''}${abs ? `<link rel="canonical" href="${abs}">\n<meta property="og:url" content="${abs}">\n<meta property="og:image" content="${image}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Fill the chair. Free the front desk. AI automation for dental clinics by Khalid Aziz.">\n` : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f7fafb">
<link rel="icon" type="image/png" sizes="48x48" href="${page.asset('img/favicon-48.png')}">
<link rel="apple-touch-icon" href="${page.asset('img/apple-touch-icon.png')}">
<link rel="preload" href="${page.asset('fonts/ArchivoExpanded-Variable.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${page.asset('fonts/HankenGrotesk-Variable.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${page.asset('css/tokens.css')}">
<link rel="stylesheet" href="${page.asset('css/components.css')}">
<link rel="stylesheet" href="${page.asset('css/site.css')}">
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')</script>
<script defer src="${page.asset('js/vendor/gsap.min.js')}"></script>
<script defer src="${page.asset('js/vendor/ScrollTrigger.min.js')}"></script>
<script defer src="${page.asset('js/ka.js')}"></script>
<script defer src="${page.asset('js/site.js')}"></script>
<script defer src="${page.asset('js/form.js')}"></script>
${page.schema ? `<script type="application/ld+json">${JSON.stringify(page.schema).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body class="ka" id="top" data-theme="light">
<a class="skip" href="#main">Skip to content</a>
${header(page)}
<main id="main">
${body}
</main>
${footer(page, site)}
</body>
</html>
`;
}
