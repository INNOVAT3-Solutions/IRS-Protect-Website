/* ==========================================================================
   IRS Protect Plus — site configuration
   This is the only file you need to edit to connect the site to your
   business. Every value is optional; the site degrades gracefully when a
   value is blank (forms fall back to email, contact rows hide, etc.).
   ========================================================================== */
window.SITE_CONFIG = {

  /* Company details shown on the Contact page, in the legal pages and in
     email fallbacks. Leave a value blank to hide that row. */
  company: {
    name: 'Best Vision Accounting',
    legalName: 'Best Vision Accounting, LLC',
    url: 'https://bvaccounting.com',
    email: 'info@bvaccounting.com',   // also the email fallback for forms
    phone: '(305) 220-9616',
    fax: '(305) 220-9617',
    hours: 'Lun–Vie: 9am–5pm · Sáb–Dom: cerrado',
    hoursEn: 'Mon–Fri: 9am–5pm · Sat–Sun: closed',
    /* Opening hours for search engines: days (Mo Tu We Th Fr Sa Su) and 24h times. */
    openingHours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '09:00', closes: '17:00' }],
    /* Official social profiles (used by search engines to connect the brand). */
    social: [
      'https://www.facebook.com/BVAccountingMiami',
      'https://www.instagram.com/bestvisionaccounting'
    ],
    address: '11401 SW 40th St, Suite 265, Miami, FL 33165',
    /* The same address split into parts, for search engines (structured
       data). Keep it identical to the address above and to the Google
       Business Profile. After editing, run the build (see README). */
    streetAddress: '11401 SW 40th St, Suite 265',
    city: 'Miami',
    region: 'FL',
    postalCode: '33165'
  },

  /* The single membership offered. Shown in the enrollment summary.
     freeMonths: promotional free period at the start of a new membership;
     1 = "first month free". The build shows the promotion bar on every page,
     the free-month hero/offer copy and the $0.00-due-today enrollment summary,
     and the price schema tells search engines the first month is free. The
     actual billing must match: the dashboard starts Stripe Checkout with the
     same free period (STRIPE_TRIAL_DAYS there). Set it to 0 to end the
     promotion, and edit the marketing copy in js/i18n.js that mentions it. */
  plan: { name: 'IRS Protect Plus', price: 19.99, freeMonths: 1 },

  /* The IRS Protect Plus dashboard (also the member portal). Notices
     submitted on /submit-notice upload straight to it, privately, /enroll
     asks it for the Stripe payment page once the terms are accepted, and
     the contact form's messages go through it to the office's inbox.
     Blank = the notice and enrollment forms say to contact the team
     instead, and the contact form falls back as below. On
     localhost the site talks to a dashboard running on port 3000 instead
     (see js/site.js). */
  dashboardUrl: 'https://app.irsprotect.us',

  /* Where the contact form goes when the dashboard can't take a message
     (not set up yet, or unreachable). Any endpoint that accepts a
     multipart/form-data POST works (Formspree, Basin, Getform…). If blank,
     the visitor's email app opens addressed to company.email. Notices and
     enrollment never use this. */
  forms: {
    endpoint: ''      // e.g. 'https://formspree.io/f/abcdwxyz'
  },

  /* Member portal / login. Every "Iniciar sesión" link opens it. */
  memberPortalUrl: 'https://app.irsprotect.us',

  /* Stripe's customer portal: members update their card or cancel there,
     signing in with their enrollment email (Stripe emails them a link).
     Linked from /refund-policy and /login; blank = those links hide. */
  billingPortalUrl: 'https://billing.stripe.com/p/login/00w9ATcZd67K8iU8ns8EM00',

  /* Notice uploads: the dashboard accepts at most this many files, each up
     to this size (PDF, JPG, PNG or HEIC). */
  maxUploadMb: 25,
  maxFiles: 10,

  /* Microsoft Clarity (anonymous session recordings and heatmaps). Create a
     project for irsprotect.us at https://clarity.microsoft.com/ and paste its
     Project ID here (Settings › Overview; about 10 lowercase letters and
     numbers). Blank = no Clarity tag. The tag loads only on the production
     hostnames irsprotect.us and www.irsprotect.us, so local servers and Vercel
     preview deployments are not recorded. In the Clarity project settings set
     Masking to Strict: IRS notices and tax details must never be recorded. */
  clarityProjectId: 'z7g4as3shr',

  /* Meta Pixel (Facebook/Instagram ad measurement). The dataset id from Meta
     Events Manager. Blank = no pixel. Like Clarity it loads only on the
     production hostnames, and never on /submit-notice or /login. It sends
     PageView, and Lead when the enroll page's details step is accepted; the
     dashboard's Conversions API sends the same Lead (same event id, so Meta
     counts it once) plus StartTrial and Purchase from Stripe. Run the build
     after changing it. */
  metaPixelId: '1228689406172925',

  /* Phone-number capture in the forms. The A2P registration review that paused
     it was approved on 2026-11-18, so the fields are shown again (the notice
     form's phone is required, the contact form's is optional, and the enroll
     form's is required so the number can prefill Stripe Checkout and tag the
     lead in GoHighLevel). Set this back to true only if phone capture has to
     pause again: it hides and disables every [data-phone-capture] field, and
     the notice form then sends the dashboard a "(not provided)" placeholder.
     Run the build after changing it. */
  hidePhoneCapture: false,

  /* GoHighLevel / LeadConnector chat widget (the ID is in the widget's embed
     code). Blank = the widget is not loaded. */
  leadConnectorWidgetId: '6aeb56646e7a665a17fa23d8',

  /* Language. Spanish pages live at the site root and English pages under
     /en/ (generated by scripts/build.mjs). The EN/ES toggle switches
     between the two versions of the same page. */
  defaultLanguage: 'es'
};
