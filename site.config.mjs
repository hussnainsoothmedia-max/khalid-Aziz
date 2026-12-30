/* Everything that changes per business lives here.
   A value of null means "not supplied yet": the site shows it as "to be added"
   and `npm run build` lists it, so nothing made up can slip into a launch. */
export default {
  name: 'Khalid Aziz',
  tagline: 'AI automation for dental clinics',

  // The live address, without a trailing slash. Used for canonical links, sitemap and social previews.
  url: null,

  // Where the contact form posts its JSON, e.g. an n8n Webhook node's production URL.
  // Until this is set the form checks the fields but says plainly that nothing was sent.
  formEndpoint: null,

  // Optional booking page (Calendly, Cal.com, Google). When set, it appears beside the form.
  bookingUrl: null,

  contact: {
    email: null,
    whatsapp: null, // digits only, with country code, e.g. '14155550100'
  },
  social: {
    LinkedIn: null,
    Instagram: null,
    YouTube: null,
  },

  legal: {
    entity: null, // registered business name
    address: null,
    updated: '30 December 2026',
  },
};
