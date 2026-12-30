/* Builds the static site into dist/. No dependencies.
   node build.mjs            build
   node build.mjs --serve    build, serve on http://localhost:4321 and rebuild on change
   node build.mjs --preview  build into preview/ with explicit index.html links */
import { cp, mkdir, rm, writeFile, readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { spawnSync } from 'node:child_process';
import http from 'node:http';
import path from 'node:path';
import site from './site.config.mjs';
import { layout } from './src/partials/layout.mjs';
import { homePage } from './src/pages/home.mjs';
import { servicePage, servicesIndex } from './src/pages/service.mjs';
import { privacy, terms, notFound } from './src/pages/legal.mjs';
import { services } from './src/data/services.mjs';

const root = import.meta.dirname;
const preview = process.argv.includes('--preview');
const out = path.join(root, preview ? 'preview' : 'dist');
const file = preview ? 'index.html' : '';

const org = {
  '@type': 'ProfessionalService', name: site.name, description: 'AI automation agency for dental clinics: appointment booking, WhatsApp reminders, patient communication and follow-up.',
  areaServed: ['US', 'GB', 'CA', 'AU'].map((c) => ({ '@type': 'Country', name: c })),
  ...(site.url && { url: `${site.url}/`, '@id': `${site.url}/#org`, logo: `${site.url}/assets/img/apple-touch-icon.png` }),
  ...(site.contact.email && { email: site.contact.email }),
  ...(Object.values(site.social).some(Boolean) && { sameAs: Object.values(site.social).filter(Boolean) }),
};
const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });
const serviceSchema = (s) => graph(
  { '@type': 'Service', name: s.name, description: s.description, serviceType: s.title, provider: org, audience: { '@type': 'BusinessAudience', audienceType: 'Dental clinics' } },
  { '@type': 'FAQPage', mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ...(site.url ? [{ '@type': 'BreadcrumbList', itemListElement: [['Home', ''], ['Services', 'services/'], [s.short, `services/${s.slug}/`]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site.url}/${p}` })) }] : []),
);

const pages = [
  { path: '', current: 'home', title: 'AI Automation for Dental Clinics | Khalid Aziz', description: 'AI booking agents, WhatsApp appointment reminders and patient follow-up for dental clinics. Fewer empty chairs and less admin for your front desk.', schema: graph(org, { '@type': 'WebSite', name: site.name, ...(site.url && { url: `${site.url}/` }) }), render: homePage },
  { path: 'services/', current: 'services', title: 'Dental Automation Services | Khalid Aziz', description: 'Five automation systems for dental practices: booking, WhatsApp reminders, patient communication, follow-up and appointment confirmations.', render: servicesIndex },
  ...services.map((s) => ({ path: `services/${s.slug}/`, current: 'services', title: `${s.title} | Khalid Aziz`, description: s.description, schema: serviceSchema(s), render: servicePage(s) })),
  { path: 'privacy/', title: 'Privacy Policy | Khalid Aziz', description: 'What Khalid Aziz collects when a dental clinic uses this website or its contact form, why we need it, and how to ask us to change or delete it.', noindex: true, render: privacy },
  { path: 'terms/', title: 'Terms and Conditions | Khalid Aziz', description: 'The terms for using the Khalid Aziz website: what the information here is for, what it is not, and who owns the content.', noindex: true, render: terms },
  { path: '404.html', title: 'Page not found | Khalid Aziz', description: 'This page has moved or never existed.', noindex: true, absolute: true, render: notFound },
];

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(path.join(root, 'src/assets'), path.join(out, 'assets'), { recursive: true });

for (const p of pages) {
  // Relative links, so the site also works from a subfolder. The 404 page can be served at any depth, so it uses "/".
  const up = p.absolute ? '/' : '../'.repeat(p.path.split('/').length - 1) || './';
  const isHome = p.path === '';
  const page = {
    ...p, preview,
    link: (to) => `${up}${to}${file}`,
    asset: (to) => `${up}assets/${to}`,
    home: isHome ? '#top' : `${up}${file}`,
    section: (id) => (isHome ? `#${id}` : `${up}${file}#${id}`),
  };
  // Pages that carry the form link to their own; the rest go to the homepage's.
  page.contact = p.noindex ? page.section('contact') : '#contact';
  const target = path.join(out, p.path.endsWith('.html') ? p.path : `${p.path}index.html`);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, layout(page, site, p.render(page, site)));
}

if (site.url && !preview) {
  const urls = pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${site.url}/${p.path}</loc></url>`).join('\n');
  await writeFile(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
await writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n${site.url ? `\nSitemap: ${site.url}/sitemap.xml\n` : ''}`);

const walk = (o, at = '') => Object.entries(o).flatMap(([k, v]) => (v === null ? [at + k] : typeof v === 'object' ? walk(v, `${at}${k}.`) : []));
console.log(`Built ${pages.length} pages into ${path.basename(out)}/`);
const todo = walk(site);
if (todo.length) console.log(`Before launch, fill in site.config.mjs: ${todo.join(', ')}`);

if (process.argv.includes('--serve')) {
  const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain' };
  http.createServer(async (req, res) => {
    let f = path.join(out, path.normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!f.startsWith(out)) return res.writeHead(403).end();
    if (await stat(f).then((s) => s.isDirectory(), () => false)) f = path.join(f, 'index.html');
    const body = await readFile(f).catch(() => null);
    if (!body) return res.writeHead(404, { 'content-type': types.html }).end(await readFile(path.join(out, '404.html')));
    res.writeHead(200, { 'content-type': types[path.extname(f).slice(1)] || 'application/octet-stream' }).end(body);
  }).listen(4321, () => console.log('http://localhost:4321'));
  let timer;
  for (const dir of ['src', 'site.config.mjs']) watch(path.join(root, dir), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => spawnSync(process.execPath, ['build.mjs'], { cwd: root, stdio: 'inherit' }), 100);
  });
}
