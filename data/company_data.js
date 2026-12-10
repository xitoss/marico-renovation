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
  tagline:     "Building & Renovation Contractor",
  // One or two sentences: used in the footer, Google results and social shares.
  description: "Best 1 Malaysia is a building and renovation contractor delivering commercial fit-outs, construction and whole-building renovation across the Klang Valley.",
  yearFounded: 2015,                                     // DEMO

  /* ------------------------------------------------------------------------
     2. CONTACT
     ------------------------------------------------------------------------ */
  phone:        "+603 6211 5903",                       // DEMO: shown on the site, any readable format
  phoneLink:    "+601124476789",                          // DEMO: same number, digits only with +60, for tap-to-call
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
     4. CREDENTIALS — trust bar (landing page) + About page.
     The trust bar shows: SSM (regNo above) · CIDB grade · years in business
     (from yearFounded) · then the extra items below.
     Only list what you can prove. "" = hidden.
     ------------------------------------------------------------------------ */
  cidbGrade: "",                                       // DEMO: e.g. "G4"; "" until confirmed
  credentials: [
    { label: "Contractor's All Risk", value: "Fully insured",             icon: "shield-check" },  // DEMO
    { label: "Site safety",           value: "Full Responsibility", icon: "hard-hat" },      // DEMO
  ],

  /* ------------------------------------------------------------------------
     5. KEY NUMBERS — landing page counters.
     REAL numbers only. Set value to null to hide a number.
     ------------------------------------------------------------------------ */
  stats: [
    { id: "projects", value: 120,    suffix: "+", label: "Projects completed" },   // DEMO
    { id: "years",    value: 10,     suffix: "",  label: "Years of experience" },  // DEMO
    { id: "sqft",     value: 250000, suffix: "+", label: "Sq ft delivered" },      // DEMO
    { id: "team",     value: 35,     suffix: "",  label: "Team members" },         // DEMO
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
  primaryCta:   { label: "Request a Proposal", href: "contact.html" },
  secondaryCta: { label: "View Our Projects",  href: "projects.html" },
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
   7b. CONTACT PERSONS — shown on the Contact page (M9). Empty list [] = hidden.
   photo:    "assets/media/team/<name>.webp" (square, ~600 px), or "" for initials
   phone:    shown as written, e.g. "+60 12-345 6789" ("" = hidden)
   whatsapp: digits only, starting 60, e.g. "60123456789" ("" = hidden)
   email:    e.g. "name@maricobusiness.com" ("" = hidden)
   -------------------------------------------------------------------------- */
export const contactPersons = [                          // CONFIRM WITH OWNER: permission to show name/photo
  { name: "Md Aminul Islam", role: "Founder & CEO, Marico Business Services", photo: "", phone: "", whatsapp: "", email: "" },
];

/* --------------------------------------------------------------------------
   8. HOW WE WORK — 6-step process (landing page timeline)
   -------------------------------------------------------------------------- */
export const process = [
  { step: 1, title: "Enquiry",                     text: "Tell us about your project by form, phone or WhatsApp.",              icon: "message-circle" },
  { step: 2, title: "Site Visit & Assessment",     text: "We visit, measure and understand your requirements on site.",         icon: "search" },
  { step: 3, title: "Design & Proposal",           text: "You receive a design direction and a fixed, itemised quotation.",     icon: "pencil-ruler" },
  { step: 4, title: "Contract & Schedule",         text: "We agree scope, price and a written timeline before work starts.",    icon: "file-signature" },
  { step: 5, title: "Execution & Progress Updates", text: "A dedicated project manager runs the site and reports every week.",   icon: "hard-hat" },
  { step: 6, title: "Handover & Warranty",         text: "Final inspection together, handover, and a written workmanship warranty.", icon: "key-round" },
];

/* --------------------------------------------------------------------------
   9. WHY CHOOSE US — 4 points. Only promise what we actually deliver.
   -------------------------------------------------------------------------- */
export const whyChooseUs = [
  { title: "Dedicated project manager",  text: "One point of contact from site visit to handover.",   icon: "user" },
  { title: "Fixed written quotation",    text: "Itemised scope and price. No hidden costs.",          icon: "file-text" },
  { title: "Weekly progress reports",    text: "Photo updates every week, so you always know where things stand.", icon: "camera" },
  { title: "Workmanship warranty",       text: "A written warranty on every completed project.",      icon: "shield-check" },  // DEMO: confirm warranty period
];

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
   11. CONTACT FORM — "Request a Proposal" (contact page)
   -------------------------------------------------------------------------- */
export const enquiry = {
  // Form service endpoint (Formspree or Web3Forms). Public by design, not a secret.
  // Formspree: "https://formspree.io/f/xxxxxxx"   Web3Forms: put the access key below instead.
  formEndpoint: "",                                      // DEMO: set up in M9
  web3formsAccessKey: "",                                // only if using Web3Forms
  successMessage: "Thank you. We've received your request and will contact you within one business day.",
  errorMessage:   "Sorry, something went wrong. Please try again, or contact us on WhatsApp.",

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

  // PDPA 2010 notice shown under the form. Keep it short and true.
  privacyNotice: "We collect your name, contact details and project information only to respond to your enquiry and prepare a proposal. We keep it securely, never sell or share it with third parties, and you can ask us to delete it at any time.",
};

/* --------------------------------------------------------------------------
   12. ANALYTICS — IDs are public by design (set up in M10). "" = off.
   -------------------------------------------------------------------------- */
export const analytics = {
  ga4MeasurementId: "",                                  // e.g. "G-XXXXXXXXXX"
  metaPixelId:      "",                                  // e.g. "123456789012345"
};
