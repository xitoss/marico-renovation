/* ==========================================================================
   COMPANY DATA — every company detail the website shows, typed ONCE here.
   Pages read from this file; never type the phone, address etc. in HTML.

   HOW TO EDIT
   - Anything marked  // DEMO  is placeholder content. Replace it with the
     real value before launch (search this file for "DEMO").
   - Leave a value as "" or null if you don't have it yet: that item is
     simply hidden on the website (never shown empty).
   - Keep the quotes "" around text and the commas at the end of lines.

   ⚠ This file is PUBLIC (public GitHub repo). Only put information here
     that you are happy for anyone to see. No passwords or secret keys.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. IDENTITY
   -------------------------------------------------------------------------- */
export const company = {
  brandName:   "Best 1 Malaysia",
  legalName:   "Marico Business Services Sdn. Bhd.",   // exact name as on SSM certificate
  regNo:       "202501053357 (1654763-A)",               // DEMO: SSM registration number
  tagline:     "Building & Renovation Consultancy",
  // One or two sentences: used in the footer, Google results and social shares.
  description: "Best 1 Malaysia matches homeowners, businesses and property owners with vetted, CIDB-registered partner contractors for building and renovation projects across the Klang Valley. Free for clients.",

  // Footer disclosure on every page (legal: we are not the contractor). Typed once here.
  operatorNote: "Best 1 Malaysia is a building & renovation project referral and consultancy service operated by Marico Business Services Sdn. Bhd. (Company No. 202501053357 (1654763-A)). Construction and renovation works are carried out by independent CIDB-registered contractors, who contract directly with clients.",

  /* ------------------------------------------------------------------------
     2. CONTACT
     ------------------------------------------------------------------------ */
  phone:        "+603 6211 5903",                       // office line, shown on the site, any readable format
  phoneLink:    "+60362115903",                          // SAME number, digits only with +60, for tap-to-call
  whatsapp:     "+601124476789",                           // DEMO: digits only, starting 60, no + or spaces (for wa.me links)
  whatsappText: "Hi Best 1 Malaysia, I'd like to discuss a project.",  // default pre-filled WhatsApp message
  email:        "sales@maricobusiness.com",            // DEMO: use the company domain, not Gmail

  address: {
    line1:    "J-07-13, Solaris Mont Kiara",                // DEMO
    line2:    "Jalan Solaris 1, Mont Kiara",                            // DEMO
    postcode: "50480",                                   // DEMO
    city:     "Kuala Lumpur",                           // DEMO
    state:    "Kuala Lumpur",                                // DEMO
    country:  "Malaysia",
  },
  // Google Maps → Share → Embed a map → copy ONLY the src="…" link
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.693713391317!2d101.6601093!3d3.1750879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4947d927cd23%3A0x1046743917d437f1!2sMarico%20Business%20Services!5e0!3m2!1sen!2smy!4v1796813007060!5m2!1sen!2smy",                                       // DEMO: empty = map hidden
  // Google Maps → Share → Copy link (opens directions on phones)
  mapLink:     "https://maps.app.goo.gl/xizSQFWYdzwuWmFM9",                                       // DEMO

  // Each line is shown as written.
  hours: [
    { days: "Monday – Friday", time: "9:00 am – 6:00 pm" },
    { days: "Saturday",        time: "9:00 am – 1:00 pm" },
    { days: "Sunday & public holidays", time: "Closed" },
  ],

  // Areas we take projects in (Contact page + Google structured data).
  serviceAreas: ["Kuala Lumpur", "Selangor", "Putrajaya", "Negeri Sembilan"],  // DEMO

  /* ------------------------------------------------------------------------
     3. SOCIAL MEDIA — full links. "" = icon hidden.
     ------------------------------------------------------------------------ */
  social: {
    facebook:  "https://facebook.com/maricobusinessservices",                                       // e.g. "https://www.facebook.com/best1malaysia"
    instagram: "",
    linkedin:  "https://www.linkedin.com/company/maricobusinesssolution",
    tiktok:    "",
    youtube:   "",
  },

  /* ------------------------------------------------------------------------
     4. TRUST BAR — landing page, under the hero. 4 short facts.
     Legal: NEVER show a CIDB grade, licence or years in business as ours
     (Marico is not a CIDB contractor; incorporated Nov 2025).
     ------------------------------------------------------------------------ */
  credentials: [
    { label: "Operated by",  value: "Marico Business Services Sdn. Bhd.", icon: "building-2" },
    { label: "Our partners", value: "CIDB-registered contractors only",   icon: "badge-check" },
    { label: "For clients",  value: "Free consultation & matching",       icon: "tag" },
    { label: "Your project", value: "One point of contact",               icon: "user" },
  ],

  /* ------------------------------------------------------------------------
     5. KEY NUMBERS — landing page counters, about OUR service only.
     REAL numbers only. null = hidden; all null = the whole section is hidden.
     Never: projects completed, sq ft delivered, years, team size (those
     would describe a contractor).
     ------------------------------------------------------------------------ */
  stats: [
    { id: "partners",      value: null, suffix: "+", label: "Partner contractors in our network" },
    { id: "consultations", value: null, suffix: "+", label: "Consultations completed" },
    { id: "areas",         value: null, suffix: "",  label: "States & territories covered" },
  ],
};

/* --------------------------------------------------------------------------
   6. SITE — navigation and calls to action (shared header & footer)
   -------------------------------------------------------------------------- */
export const site = {
  url: "https://best1malaysia.com",
  ogImage: "assets/media/brand/og-image.jpg",
  nav: [
    { label: "Home",     href: "index.html" },
    { label: "About",    href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Projects", href: "projects.html" },
    { label: "Contact",  href: "contact.html" },
  ],
  primaryCta:   { label: "Get a Free Consultation", href: "contact.html" },
  secondaryCta: { label: "How It Works",            href: "index.html#how-it-works" },
  // Footer, after the copyright line (every page)
  legalLinks: [
    { label: "Terms",   href: "terms.html" },
    { label: "Privacy", href: "privacy.html" },
  ],
};

/* --------------------------------------------------------------------------
   6b. HOME PAGE — hero photo and client logos
   -------------------------------------------------------------------------- */
export const home = {
  // Full-width hero photo of your best finished project (landscape, ~1920 px
  // wide, WebP, under 300 KB). "" = elegant navy background instead.
  heroImage:    "",                  // e.g. "assets/media/projects/<id>/cover.webp"
  heroImageAlt: "",                  // describe the photo, e.g. "Completed open-plan office in KL"

  // Client / partner logos for the trust bar. ONLY with the client's permission.
  // Each: { name: "Company name", logo: "assets/media/clients/<name>.svg" }
  // Empty list = no logo row.
  clients: [],
};

/* --------------------------------------------------------------------------
   7. ABOUT US — about.html
   Best 1 Malaysia is a project consultancy & referral service, NOT a
   contractor. All works are done by independent, CIDB-registered partner
   contractors. Never write that we build, renovate, manage or supervise.
   -------------------------------------------------------------------------- */
export const about = {
  // Photo behind the About headline (landscape, ~1920 px, WebP, < 300 KB).
  // Use a photo of OUR people (e.g. a client consultation), never of a
  // contractor's workers or site. "" = plain navy background.
  heroImage:    "",
  heroImageAlt: "",

  // About → Who we are
  whoWeAre: [
    "Best 1 Malaysia helps homeowners, businesses and property owners find the right contractors for their building and renovation projects, and supports them from the first consultation to handover.",
    "All works are carried out by independent, CIDB-registered partner contractors. You sign directly with the contractor you choose, and we stay with you as your single point of contact. Our service is free for clients.",
  ],
  // Short points shown beside "Who we are".
  highlights: [
    { text: "CIDB-registered partner contractors only", icon: "badge-check" },
    { text: "Free for clients",                         icon: "tag" },
    { text: "One point of contact, start to handover",  icon: "user" },
  ],

  // About → Backed by Marico Business Services
  // Do NOT add years in business (incorporated 14 Nov 2025), shareholding or capital.
  operator: {
    name: "Marico Business Services Sdn. Bhd.",
    url:  "https://www.maricobusiness.com",
    logo: "assets/media/brand/marico-logo.webp",
    text: [
      "Marico Business Services Sdn. Bhd. is a Kuala Lumpur-based diversified business services company. Its activities span trading, general consultancy, technology and cleaning / service work.",
      "Best 1 Malaysia is Marico's building and renovation consultancy service, built on its consultancy and business-development activity.",
    ],

    // Other Marico businesses (About → "Also part of Marico Business Services").
    // A small, secondary block. Empty list [] = hidden. Shown in this order.
    //   name      REQUIRED  e.g. "Marico Trading"
    //   category  REQUIRED  short label, e.g. "Local trading", "E-commerce", "International trading"
    //   text      OPTIONAL  one sentence on what it does (max ~110 characters)
    //   logo      OPTIONAL  "assets/media/brand/marico/<name>.webp": transparent background,
    //                       square, about 256 px. Shown small (44 px), so use the
    //                       icon/symbol, not a wide wordmark. "" = initials on a navy tile.
    //   url       OPTIONAL  full website link, e.g. "https://…". "" = card without a link.
    businesses: [
      { name: "Marico Fresh", category: "E-commerce",
        text: "Online grocery for fresh food and everyday essentials. Good food, great prices.",
        logo: "assets/media/brand/marico/marico-fresh.webp",   // full logo: marico-fresh-logo.webp
        url: "https://www.maricofresh.com" },
      { name: "Marico Local Trading", category: "Local trading",
        text: "Sourcing and supply of goods for businesses across Malaysia.",
        logo: "assets/media/brand/marico/local-trading.svg",
        url: "https://www.maricobusiness.com" },
      { name: "Marico International Trading", category: "International trading",
        text: "Import and export trade between Malaysia and overseas partners.",
        logo: "assets/media/brand/marico/international-trading.svg",
        url: "https://www.maricobusiness.com" },
    ],
  },

  // About → Our approach (Marico's values, rewritten for this service)
  values: [                                              // CONFIRM WITH OWNER
    { title: "Integrity",   text: "Honest, independent advice. We explain your options plainly, including what each contractor will and won't do.", icon: "shield-check" },
    { title: "Quality",     text: "We introduce only partner contractors whose registration, insurance and past work we have checked.",          icon: "badge-check" },
    { title: "Reliability", text: "We reply promptly, follow up when we say we will, and keep you updated until handover.",                       icon: "calendar-check" },
    { title: "Partnership", text: "Long-term relationships with clients and contractors, so every introduction is built on trust.",               icon: "handshake" },
  ],

  // About → How we choose our partners. Only list checks we really do.
  partnerChecks: [                                       // CONFIRM WITH OWNER
    "Valid CIDB registration in the right grade and category for your project",
    "Valid insurance cover",
    "Past work we have reviewed",
    "References from previous clients",
    "Clear, itemised written quotations",
  ],

};

/* --------------------------------------------------------------------------
   7b. CONTACT PERSONS — "Talk to us directly" cards on the Contact page.

   HOW TO ADD A PERSON
   1. Copy one block below (from { to },) and paste it under the last one.
   2. Save a square photo (400 × 400 px, WebP) as
      assets/media/contact-persons/<first-name>.webp, or leave photo "" for
      initials on a navy circle.
   3. Only add people who have agreed to be shown on the website.

   FIELDS
   published  true = shown, false = hidden (keep for later)
   name       as on their business card
   role       job title, e.g. "Head of Sales"
   photo      path to the square photo, or ""
   phone      mobile, shown as written (tap to call). "" = hidden
   whatsapp   WhatsApp number, any format (+60 …). "" = hidden
   email      "" = hidden
   A person is shown only with at least one of phone / whatsapp / email.
   -------------------------------------------------------------------------- */
export const contactPersons = [
  {
    published: true,
    name:     "Ustaz Azmi Abdurrahman",
    role:     "Head of Sales",
    photo:    "assets/media/contact-persons/azmi.webp",
    phone:    "+60 19-957 0717",
    whatsapp: "+60 19-957 0717",       // CONFIRM WITH OWNER: is this mobile also on WhatsApp?
    email:    "sales@maricobusiness.com",
  },
  {
    published: true,
    name:     "Md Moniruzzaman",
    role:     "Head of Procurement & Logistics",
    photo:    "assets/media/contact-persons/monir.webp",
    phone:    "+60 11-2447 6789",
    whatsapp: "+60 11-2447 6789",       // same number as the company WhatsApp
    email:    "sales@maricobusiness.com",
  },
];

/* --------------------------------------------------------------------------
   8. HOW IT WORKS — 5 steps of our referral service (landing page timeline).
   Never say we manage, supervise or execute the works.
   -------------------------------------------------------------------------- */
export const process = [
  { step: 1, title: "Tell us about your project",         text: "Free consultation by phone, WhatsApp or meeting.",                                  icon: "message-circle" },
  { step: 2, title: "We shortlist the right contractors",  text: "Matched by project type, size, location and budget.",                               icon: "search" },
  { step: 3, title: "Site visit & quotations",             text: "Partner contractors assess the site and quote; we help you compare.",               icon: "clipboard-list" },
  { step: 4, title: "You choose and sign directly",        text: "Your contract is with the contractor you choose.",                                  icon: "file-signature" },
  { step: 5, title: "We stay in touch to handover",        text: "One point of contact for updates and follow-up.",                                   icon: "handshake" },
]

/* --------------------------------------------------------------------------
   9. WHY CLIENTS USE BEST 1 MALAYSIA — 4 points. Only promise what we actually do.
   -------------------------------------------------------------------------- */
export const whyChooseUs = [                             // CONFIRM WITH OWNER: keep only what we actually do
  { title: "Vetted partners",       text: "We check CIDB registration, insurance and past work before introducing a contractor.", icon: "badge-check" },
  { title: "Free for clients",      text: "Our consultation and matching cost you nothing.",                                   icon: "tag" },
  { title: "Better comparisons",    text: "Clear quotations, explained in plain language.",                                    icon: "file-text" },
  { title: "One point of contact",  text: "We follow up so you don't chase multiple parties.",                                 icon: "user" },
]

/* --------------------------------------------------------------------------
   10. TESTIMONIALS — REAL quotes only, with the client's permission.
   Set published: false to hide one. No published testimonials = section hidden.
   -------------------------------------------------------------------------- */
export const testimonials = [
  {
    published: false,                                     // DEMO: set false (or replace) before launch
    quote: "DEMO: Replace with a real client quote, two or three sentences about the result and the experience of working with us.",
    name: "Client Name (Demo)",
    role: "Facilities Manager",
    company: "Company Name (Demo)",
    project: "demo-office-fit-out",                      // optional: id from project_data.js, links to that project
  },
  {
    published: false,                                     // DEMO
    quote: "DEMO: A second real client quote. Specific details (on time, on budget, clean site) are more convincing than general praise.",
    name: "Client Name (Demo)",
    role: "Homeowner",
    company: "",
    project: "",
  },
];

/* --------------------------------------------------------------------------
   11. CONSULTATION FORM — contact page
   No email service: "Send via WhatsApp" opens WhatsApp to company.whatsapp
   with everything the visitor typed already filled in.
   -------------------------------------------------------------------------- */
export const enquiry = {
  whatsappIntro:  "Hi Best 1 Malaysia, I'd like a free consultation.",   // first line of the message
  successMessage: "WhatsApp is opening with your details filled in. Just press send there, and we'll get back to you within one business day.",
  errorMessage:   "WhatsApp couldn't be opened. Please call us or message us on WhatsApp directly.",

  // Dropdown options. "Project type" options come from the pillars in services.js.
  budgetRanges: [
    "Below RM 50,000",
    "RM 50,000 – RM 150,000",
    "RM 150,000 – RM 500,000",
    "RM 500,000 – RM 1 million",
    "Above RM 1 million",
    "Not sure yet",
  ],
  timelines: [
    "As soon as possible",
    "Within 1–3 months",
    "Within 3–6 months",
    "More than 6 months",
    "Just planning",
  ],

  // Consent checkbox (required). We pass project details to partner contractors,
  // so the visitor must agree to that (PDPA 2010).
  consentText: "I agree that Best 1 Malaysia (Marico Business Services Sdn. Bhd.) may share my project details with selected partner contractors so they can contact me about a quotation.",

  // PDPA 2010 notice shown under the form. Keep it short and true.
  privacyNotice: "We collect your name, contact details and project information to respond to your enquiry. With your consent, we share your project details only with the partner contractors we select for your project, so they can contact you about a quotation. We never sell your data, and you can ask us to access, correct or delete it at any time.",
};

/* --------------------------------------------------------------------------
   12. ANALYTICS — IDs are public by design. "" = off (nothing is loaded).
   Loaded by assets/js/seo.js, only on the live site (never on local previews).
   The Privacy page's cookies section updates itself to match.
   GA4:  analytics.google.com → Admin → Data streams → Web → "Measurement ID"
   Meta: business.facebook.com → Events Manager → Data sources → Pixel ID
   Leads are recorded when someone taps WhatsApp / call / email or sends the
   enquiry form (GA4 event "generate_lead", Meta event "Contact").
   -------------------------------------------------------------------------- */
export const analytics = {
  ga4MeasurementId: "",                                  // e.g. "G-XXXXXXXXXX"
  metaPixelId:      "",                                  // e.g. "123456789012345"
};
