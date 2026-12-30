# Khalid Aziz: AI automation for dental clinics

The agency website. Static HTML, CSS and JavaScript, built with one Node script and no dependencies.
Needs Node 18 or later.

```bash
npm run dev
```

Builds the site and serves it at http://localhost:4321.

```bash
npm run build
```

Writes the finished site to `dist/`, and lists any business detail that is still missing.
Upload the contents of `dist/` to any static host. No server is needed.

## Before launch

Fill in `site.config.mjs`. Anything left as `null` shows on the site as "to be added", so it can't be missed.

| Setting | What it does |
| --- | --- |
| `url` | Turns on canonical links, `sitemap.xml` and social previews |
| `formEndpoint` | Where the contact form sends its data. **Until it is set, the form sends nothing and says so** |
| `contact.email`, `contact.whatsapp` | Footer, "Talk to our team" button, email fallback in the form |
| `bookingUrl` | Optional calendar link beside the form |
| `social`, `legal` | Footer and legal pages |

Also:

- The privacy policy and terms are drafts. Fill in the gaps and have them checked by a lawyer.
- The four commitments on the homepage and the answers on the service pages are promises to clients. Confirm each one.
- The names and messages in the examples are made up. Don't replace them with real patient data.

## Contact form

It posts JSON with `Content-Type: application/json`:

```json
{
  "name": "…",
  "clinic": "…",
  "email": "…",
  "whatsapp": "+44 …",
  "website": "",
  "automate": ["booking", "reminders"],
  "automateLabels": ["Appointment booking", "WhatsApp reminders"],
  "page": "https://…/"
}
```

- Any 2xx answer shows "Request sent". Anything else keeps the details in the form and offers email instead.
- The endpoint must allow requests from the site's domain (in an n8n Webhook node: Options, Allowed Origins).
- `"trap": true` means a bot filled in the hidden field. Drop those.
- Check the fields again on the server. The checks in the browser can be bypassed.

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/` | Services, problems, process steps, commitments: most of the copy |
| `src/pages/`, `src/partials/` | Page templates, header, footer, form, illustrations |
| `src/assets/css/tokens.css`, `components.css` | From the Khalid Aziz design system. Don't edit by hand |
| `src/assets/css/site.css` | Everything specific to this site |
| `src/assets/js/site.js`, `form.js` | Page motion and the contact form |
| `src/assets/js/vendor/` | GSAP and ScrollTrigger 3.15.1, hosted locally |
| `docs/tokens.json` | The design tokens `tokens.css` was made from |

To add a service, add an entry to `src/data/services.mjs` and a visual for it in `src/partials/visuals.mjs`.

## Design rules worth keeping

- Dark means a person does it. Pale, with a small square and the word "Automated", means the system does it. The diagonal cut is the handover between them.
- Turquoise is only for the main button, one per section.
- Light blue is only for the hero and the contact section.
- No invented reviews, results, client names or certifications.
- All motion stops when the visitor's device asks for reduced motion, and the site works without JavaScript except for the form.
