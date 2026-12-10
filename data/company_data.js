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
  legalName:   "Marico Business Services Sdn Bhd",              // DEMO: exact name as on SSM certificate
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
   7. ABOUT US
   -------------------------------------------------------------------------- */
export const about = {
  // Short intro paragraphs at the top of the About page.
  intro: [
    "Best 1 Malaysia was founded to give developers, businesses and property owners one accountable contractor from design to handover.",
    "Today our in-house team and trusted trade partners deliver commercial fit-outs, building works and whole-house renovations across the Klang Valley.",
  ],
  mission: "To deliver every project safely, on schedule and to the agreed budget, with clear communication from the first site visit to the final handover.",
  vision:  "To be the contractor Malaysian businesses and homeowners trust first for projects that matter.",

  // Company history, oldest first.
  milestones: [
    { year: 2015, title: "Company founded",          text: "Started as a renovation contractor in Petaling Jaya." },
    { year: 2018, title: "First commercial fit-out", text: "Completed our first full office fit-out for a corporate client." },
    { year: 2021, title: "CIDB upgrade",             text: "Upgraded our CIDB grade to take on larger building works." },
    { year: 2025, title: "100+ projects",            text: "Passed 100 completed projects across commercial and residential sectors." },
  ],

  // Sectors we serve (About → Our expertise).
  sectors: [
    { id: "commercial",  title: "Commercial",  text: "Offices, retail, showrooms and F&B outlets.",       icon: "building-2" },
    { id: "residential", title: "Residential", text: "Landed homes, condominiums and rental properties.", icon: "house" },
    { id: "hospitality", title: "Hospitality", text: "Restaurants, cafés and boutique hotels.",           icon: "utensils" },
    { id: "industrial",  title: "Industrial",  text: "Warehouses, factories and workshops.",              icon: "warehouse" },
  ],

  // Trades done by our own team (not subcontracted). Only list what is true.
  inHouseTrades: ["Project management", "Carpentry", "Painting", "Tiling", "Electrical", "Plumbing"],  // DEMO

  // Leadership. Leave the list empty [] to hide the Team section.
  // photo: "assets/media/team/<name>.webp" (square, ~600 px), or "" for initials.
  team: [
    { name: "Team Member Name (Demo)", role: "Managing Director", bio: "DEMO: One or two sentences on experience and what they lead.", photo: "" },
    { name: "Team Member Name (Demo)", role: "Project Director",  bio: "DEMO: One or two sentences on experience and what they lead.", photo: "" },
  ],
};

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
