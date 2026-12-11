# Company Website — Project Specification

> The single source of truth for building the website. Read it before starting each milestone.
> Update it when a decision changes (colours, page structure, data fields), so the code and this file always agree.

---

## 0. Goal & Positioning

**Goal:** a premium, corporate-style website that makes **developers, corporate clients, property owners and businesses** trust us enough to contact us about **large projects** (commercial fit-outs, construction, whole-building renovation, design & build).

**Business model (repositioned):** Best 1 Malaysia is a building & renovation project **referral and consultancy service** operated by **Marico Business Services Sdn. Bhd.** (202501053357 (1654763-A)). Marico holds **no CIDB registration**: all works are carried out by independent, CIDB-registered **partner contractors**, who quote, contract directly with the client and give the warranty. We consult, match, help compare quotations and stay in touch until handover. Free for clients (partners pay a referral fee). Only post-renovation cleaning is delivered by Marico itself.

> *"Your trusted partner for building and renovation projects. We match you with vetted, CIDB-registered contractors and stay with you from first consultation to handover. Free for clients."*

**Wording rule:** never present us as the contractor: no "we build / renovate / install / manage / supervise", no workmanship warranty, no projects, years, sq ft or CIDB grade as ours (CIDB Act 1994 s.25, Consumer Protection Act 1999). Full wording table: `docs/CLAUDE_CODE_PROMPT_repositioning.md` (internal, not in git).

**Positioning rule:** we accept projects of every size, but the website **leads with large projects**. Small services (handyman, aircon servicing, cleaning) are listed, but never on the hero or first screen.

**What "premium" means on this site:**

| Do | Don't |
|---|---|
| Large, high-quality photos (partner projects only with written permission; stock only to illustrate a type of work) | Generic clip-art icons, cartoon illustrations, other companies' work shown as ours |
| Generous white space, few elements per screen | Crowded sections, many colours, flashing banners |
| 2 typefaces, 1 accent colour, used consistently | Many fonts, gradients everywhere, rainbow buttons |
| Real numbers about our service (partners in network, consultations) | Vague claims ("best in Malaysia", "No. 1"), contractor stats (projects, years, sq ft) |
| Subtle motion (fade-in on scroll, image hover zoom) | Heavy animation, auto-playing sliders with fast timing, popups |
| A clear next step on every page (**Get a Free Consultation**) | Several competing call-to-action buttons |

**Primary call to action:** `Get a Free Consultation` (contact page: form sent via WhatsApp, or call).
**Secondary call to action:** `How It Works` (landing page section).

---

## 1. Tech Stack & Hosting

| Item | Decision |
|---|---|
| Languages | HTML5, CSS3 (custom properties), vanilla JavaScript (ES modules) |
| Frameworks | None. Optional: a small library for scroll animations only if needed |
| Hosting | GitHub Pages, **public repo** |
| Domain | Custom domain (e.g. `www.ourcompany.com.my`) with HTTPS enforced |
| Forms | GitHub Pages has no server. Use a form service (Formspree or Web3Forms, free tier) + WhatsApp link as backup |
| Analytics | Google Analytics 4 + Meta Pixel (needed to measure the Facebook ads) |
| Maps | Google Maps embed (iframe) on the Contact page |

> ⚠️ **Public repo = everything is visible.** Never commit passwords, API secret keys or private documents. Company phone, email, address and registration number are public information, so they are fine in `company_data.js`.

---

## 2. Folder Structure

```
/
├── index.html                 # Landing page
├── coming-soon.html           # The old holding page (kept for reference / reuse)
├── about.html
├── services.html
├── projects.html              # "Partner Projects" (projects by partner contractors, with permission)
├── contact.html
├── terms.html                 # Terms of Use (referral model, DRAFT until legal review)
├── privacy.html               # Privacy Notice, PDPA 2010 (DRAFT; BM version needed)
├── thank-you.html             # Shown after the form is sent; counts the form conversion (noindex, Disallowed, never linked)
├── 404.html                   # Custom "page not found" (root-relative paths: served for any missing URL)
├── template.html              # Starting point for every new page (noindex)
├── CNAME                      # Custom domain for GitHub Pages (best1malaysia.com)
├── favicon.ico                # Copy of the favicon at the root (browsers request /favicon.ico)
├── MILESTONES.md              # Milestone checklist
├── robots.txt               # Allows all, points to the sitemap
├── sitemap.xml                # Indexable pages only; update <lastmod> on content changes
├── PROJECT_SPEC.md            # This file
├── DESIGN_SYSTEM.md           # Output of M1
│
├── assets/
│   ├── css/
│   │   ├── tokens.css         # Colours, fonts, spacing (CSS variables only)
│   │   ├── base.css           # Reset, typography, layout helpers
│   │   ├── components.css     # Buttons, cards, nav, footer, forms
│   │   └── pages/             # Page-specific styles (home.css, services.css …)
│   ├── js/
│   │   ├── main.js            # Header, mobile menu, CTA band, footer, WhatsApp button, scroll reveal
│   │   ├── utils.js           # Shared helpers: root-relative URLs, icons, WhatsApp/tel/mail links
│   │   ├── seo.js             # JSON-LD structured data (via main.js)
│   │   ├── tracking.js        # Google Ads + GA4 + Meta Pixel, conversions, WhatsApp/phone click tracking (via main.js)
│   │   ├── thank-you.js       # Counts the form conversion once, adds WhatsApp/phone buttons
│   │   ├── home.js            # Fills the landing page sections from data
│   │   ├── project-card.js    # Project card + photo placeholder (landing + projects)
│   │   ├── render-services.js # Builds services page from data
│   │   ├── projects.js        # Which projects are shown (published, permission, not demo)
│   │   ├── render-projects.js # Builds "Partner Projects" page from data/project_data.js
│   │   ├── about.js           # Fills the About page from data
│   │   ├── contact.js         # Consultation form (Web3Forms → thank-you.html), contact persons, map
│   │   └── legal.js           # Fills company details into Terms & Privacy
│   └── media/
│       ├── brand/             # Logo family (SVG + PNG + WebP), favicon/ set, og-image.jpg
│       ├── projects/          # One folder per project: /projects/<project-id>/
│       ├── services/          # One image per service CATEGORY (not per service)
│       └── icons/             # Lucide line icons + brands/, combined in sprite.svg
│
└── data/
    ├── company_data.js        # Company info, nav, about, process, testimonials, form options
    ├── tracking.js            # Every tracking ID (Google Ads, conversions, GA4, Meta Pixel): typed nowhere else
    ├── services.js            # Service pillars, categories, services
    └── project_data.js        # Portfolio entries (Our Projects page)
```

**Rule:** company details, services and projects are typed **once**, in `/data`. Pages read from there. Never hard-code the phone number or address in HTML.

---

## 3. Data Files

### 3.1 `data/company_data.js`

Everything about the company, typed once. Values marked `// DEMO` are placeholders to replace before launch; `""` / `null` hides an item on the site.

| Export | Contents | Used by |
|---|---|---|
| `company` | brand & legal name, SSM `regNo`, `cidbGrade`, tagline, description, `yearFounded`, phone (+ `phoneLink`), `whatsapp` (digits) + default `whatsappText`, email, address, `mapEmbedUrl` / `mapLink`, `hours[]`, `serviceAreas[]`, `social{}`, extra `credentials[]`, `stats[]` | Nav, footer, WhatsApp button, trust bar, key numbers, Contact, JSON-LD |
| `site` | site `url`, `ogImage`, `nav[]`, `primaryCta`, `secondaryCta` | Nav, footer, CTA bands |
| `home` | `heroImage` + `heroImageAlt` (optional hero photo), `clients[]` (logos, with permission) | Landing hero + trust bar |
| `about` | `intro[]`, `mission`, `vision`, history `milestones[]`, `sectors[]`, `inHouseTrades[]`, `team[]` | About page |
| `process` | 6 steps (title, text, icon) | Landing "How we work" |
| `whyChooseUs` | 4 points (title, text, icon) | Landing + About |
| `testimonials` | quote, name, role, company, optional project id, `published` | Landing |
| `enquiry` | `web3formsAccessKey`, email subject, error message, WhatsApp-fallback texts, `budgetRanges[]`, `timelines[]`, PDPA `privacyNotice` | Contact form |

Tracking IDs (Google Ads, conversion labels, GA4, Meta Pixel) live in **`data/tracking.js`** only. An ID that is `""` or still contains `XXXX` is skipped.

### 3.2 `data/services.js` — structure

Services are grouped into **pillars → categories → services**. This keeps the page clean and premium, while still covering every service (6 pillars, 18 categories, 116 services).

Each pillar also has `filterLabel` (filter button text) and `icon`; each category has `icon`. `image` is optional everywhere ("" = branded placeholder). Pillar `id`s are used in links (`services.html#commercial`): don't change them once live.

```js
export const pillars = [
  {
    id: "commercial",
    title: "Commercial & Corporate",
    summary: "Office, retail and F&B fit-outs delivered on schedule.",
    featured: true,                         // shown on landing page
    categories: [
      {
        id: "commercial-fitout",
        title: "Commercial Fit-Out",
        image: "assets/media/services/commercial-fitout.webp",
        services: ["Office renovation", "Shop lot / retail fit-out", "Restaurant & F&B fit-out"],
        whatsappText: "Hi, I'd like a proposal for a commercial fit-out project.",
      },
    ],
  },
];
```

### 3.3 `data/project_data.js` — structure

One object per project. The file contains a commented **demo project** and full instructions: copy the demo block to add a project. Optional fields can be `""` / `[]` and that part of the page is hidden; projects without photos show a branded placeholder.

```js
export const projects = [
  {
    id: "office-fit-out-kl-2025",   // required, unique, lowercase-with-dashes; link = projects.html#<id>; photo folder name
    published: true,                // required; false = hidden draft
    featured: true,                 // required; also shown on the landing page
    name: "Corporate Office Fit-Out",
    category: "Commercial",         // Commercial | Construction | Residential | Hospitality (filter)
    location: "Kuala Lumpur",
    year: 2025,
    short_desc: "One sentence for the card.",
    long_desc: ["Brief…", "Challenge…", "Result…"],   // paragraphs for the detail view
    client: "Confidential",         // optional, name only with permission
    size: "8,500 sq ft",            // optional
    duration: "10 weeks",           // optional
    scope: ["Space planning", "M&E works"],          // optional
    image: "assets/media/projects/<id>/cover.webp",  // optional cover photo
    gallery: [{ src: "…/01.webp", alt: "Open-plan workspace" }],          // optional
    before_after: [{ before: "…/before-01.webp", after: "…/after-01.webp", caption: "Reception" }], // optional
  },
];
export const projectCategories = ["Commercial", "Construction", "Residential", "Hospitality"];
```

---

## 4. Service Structure (for the website)

Grouped by **pillar**, with the largest work first. The 17 categories from the services report sit inside these 6 pillars (renovation is split into commercial fit-out and residential renovation, giving 18).

### Pillar 1 — Commercial & Corporate ⭐ (featured)
- **Commercial Fit-Out:** office & commercial renovation · shop lot / retail fit-out · restaurant & F&B fit-out
- **Commercial Interior Design:** space planning & layout · 3D rendering & visualisation · design & build packages · commercial interior design

### Pillar 2 — Construction & Building ⭐ (featured)
- **Construction:** new bungalow / house build · house extension (kitchen, rear, side) · additional floor / storey · porch & car porch · brickwork & wall building · demolition & hacking · concrete works & slab casting · fencing & boundary walls · drainage & earthworks · building plan & permit assistance
- **Roofing & Waterproofing:** roof replacement (tiles, metal deck) · roof leak repair · rooftop / bathroom waterproofing · wall seepage treatment · gutter installation & repair · ceiling stain & water damage repair · skylight installation

### Pillar 3 — Residential Renovation ⭐ (featured)
- **Renovation:** whole-house renovation · landed house renovation · condo / apartment renovation · kitchen renovation · bathroom / toilet renovation · bedroom & living room makeover · old house restoration · rental unit refresh (for landlords)
- **Carpentry & Built-ins:** kitchen cabinets · wardrobes & walk-in closets · TV cabinets & feature walls · shoe cabinets & storage · study tables & built-in desks · door installation & replacement · custom furniture

### Pillar 4 — Building Services (M&E)
- **Electrical:** full house rewiring · new wiring & power points · lighting installation · DB box upgrade · three-phase upgrade · trip & short-circuit troubleshooting · ceiling fan installation · water heater installation · EV charger installation · solar panel installation · electrical safety inspection
- **Plumbing:** pipe replacement · leak detection & repair · water tank installation & cleaning · water pump installation & repair · water heater / shower piping · water filter installation · sink, basin & tap installation · toilet bowl installation · clogged drain & toilet unclogging · sewerage & manhole repair
- **Air-Conditioning:** aircon installation · piping & trunking works · general & chemical servicing · aircon repair & gas top-up · aircon relocation / dismantling
- **Security & Smart Home:** CCTV installation · alarm systems · digital door locks · smart home setup

### Pillar 5 — Finishes & Specialist Works
- **Painting:** interior painting · exterior painting · condo & landed house repaint · commercial / office painting · feature walls & texture painting · wallpaper installation · waterproof / anti-fungus coating · wall crack repair & skim coat · wood & door varnishing · metal gate & grille painting
- **Flooring & Tiling:** floor tiling (ceramic, porcelain) · wall tiling · vinyl / SPC flooring · laminate & timber flooring · epoxy flooring · marble polishing & restoration · tile re-grouting & hollow tile repair
- **Ceiling & Partition:** plaster ceiling · cornice & L-box design · drywall / gypsum partitions · ceiling repair
- **Glass & Aluminium:** aluminium windows & sliding doors · glass partitions · shower screens · mirrors & glass panels · window replacement
- **Metal Works:** main gates & autogates · window & door grilles · staircase & balcony railings · awnings · stainless steel works
- **Landscaping:** garden design & landscaping · hardscape (pathways, paving, decking) · lawn / turf installation · pond & water features · outdoor lighting · vertical / green walls · tree trimming & cutting · garden maintenance

### Pillar 6 — Maintenance & Aftercare
- **Maintenance:** annual maintenance contracts · small repairs & fixes · lock & door repair · curtain & blind installation · furniture assembly
- **Cleaning:** post-renovation cleaning · move-in / move-out cleaning · debris & waste disposal

---

## 5. Pages

Every page has: shared nav, shared footer, a page hero, one clear call to action, a floating WhatsApp button (bottom-right), unique `<title>` and meta description.

### 5.1 Landing page (`index.html`)

Sections, in this order (referral model, M10):

1. **Hero:** animated line drawing (plan → build → handover) or a photo. Headline *"Build and renovate with confidence."*, sub-headline *"We match you with vetted, CIDB-registered contractors … Free for clients."*, buttons `Get a Free Consultation` + `How It Works`.
2. **Trust bar:** Operated by Marico Business Services Sdn. Bhd. · CIDB-registered partner contractors only · Free consultation & matching · One point of contact (`company.credentials`). Never a CIDB grade or years as ours.
3. **How it works:** 5 steps (`process`), horizontal on desktop, vertical on mobile: Tell us about your project → We shortlist the right contractors → Site visit & quotations → You choose and sign directly → We stay in touch to handover.
4. **Why clients use Best 1 Malaysia:** 4 cards (`whyChooseUs`): vetted partners, free for clients, better comparisons, one point of contact.
5. **Partner photo band:** full-bleed stock photo (illustration only) + "Every project is delivered by an independent, CIDB-registered partner contractor…".
6. **What we can help with:** the 3 featured pillars as large image cards, intro *"Projects we help you plan and deliver through our partner network."*, then "View all services".
7. **Partner projects:** featured projects with `permission_confirmed: true`, caption *"Delivered by Best 1 Malaysia partner contractors."* None = hidden.
8. **Key numbers:** stats about our service only (partners in network, consultations, areas). All `null` = hidden.
9. **Testimonials:** real quotes about our service, with permission. None = hidden.
10. **Closing call to action band:** *"Planning a project? Talk to us first. It's free."* + `Get a Free Consultation`.

### 5.2 About Us (`about.html`)

Repositioned (M6): Best 1 Malaysia is a project consultancy & referral service operated by Marico Business Services Sdn. Bhd., not a contractor. All works are done by independent, CIDB-registered partner contractors.

1. Hero: "About Best 1 Malaysia" + "A building & renovation project consultancy by Marico Business Services." (optional photo of our own people, never a contractor's site)
2. Who we are: what the service does, works by CIDB-registered partner contractors, free for clients
3. Backed by Marico Business Services: company description, Marico logo, link to maricobusiness.com (no years in business, shareholding or capital)
4. Our approach: Integrity, Quality, Reliability, Partnership
5. How we choose our partners: CIDB registration, insurance, past work, references, written quotations
   + a small secondary block "Also part of Marico Business Services": other Marico businesses (logo, name, category, one line, website) from `about.operator.businesses`
6. Company details: registered name, company no., registered address (Companies Act 2016 s.30)
7. Call to action band

Contact persons (name, role, photo, phone, WhatsApp, email) live in `contactPersons` and are shown on the Contact page (5.5), not here.

### 5.3 Services (`services.html`)

- Rendered from `data/services.js`.
- **Filter bar by pillar** (All · Commercial · Construction · Residential · M&E · Finishes · Maintenance). Filtering updates the URL hash (e.g. `services.html#commercial`) so pillars can be linked from ads and social posts.
- Each **category** = a card with one image, title, its list of services, and a **WhatsApp button** that opens `https://wa.me/<whatsapp>?text=<category whatsappText>` (pre-filled, URL-encoded).
- Use **one image per category** (18 images), not one per service. Real project photos first; licensed stock only where we have none.
- Repositioned (M7): one line under the hero: *"All building and renovation works are carried out by independent, CIDB-registered partner contractors."* Pillar summaries use referral wording ("by our partner contractors", "find the right contractor for …"). WhatsApp messages ask for a free consultation.
- Cleaning (`deliveredBy: "Marico"`) is the only category Marico delivers itself: its button asks for a quote instead of a consultation (no badge shown).
- A category can also be linked directly: `services.html#plumbing` opens its pillar and scrolls to the card.
- Pillar order on this page (filter + sections): the 3 featured pillars first, in `services.js` order; then the rest sorted by most categories, then most services (M10). Landing page and footer keep the `services.js` order.

### 5.4 Partner Projects (`projects.html`)

Big clients judge us on past work before anything else. This page is essential.

- Rendered from `data/project_data.js` by `assets/js/render-projects.js`.
- Filter by category (All · Commercial · Construction · Residential · Hospitality). Only categories that have projects get a button; no filter bar when there is only one.
- Grid of project cards (cover image, title, location, year, size).
- Clicking a card opens a detail view (`<dialog>`, deep-linkable as `projects.html#<id>`) with gallery (arrows, thumbnails, swipe, keyboard), story, scope, facts and a Request a Proposal button. Full-screen on mobile.
- Photos are optional everywhere: no photo = branded placeholder.
- Before/after images where available.
- Repositioned (M8): these are projects **by our partner contractors**. Each project has `contractor` and `permission_confirmed`; only projects with `permission_confirmed: true` (written permission) are shown. Every card and detail view says *"Delivered by: <contractor>, a Best 1 Malaysia partner contractor."* (or *"Delivered by a Best 1 Malaysia partner contractor."* when not named).
- No permitted project yet: the Projects nav link, the landing page's Featured projects and the page itself stay hidden (visitors are sent to the home page) instead of a "coming soon" page.

### 5.5 Contact Us (`contact.html`)

- **Request a Proposal form** with fields: name*, company, phone*, email*, project type (dropdown = pillars), project location, estimated budget range (dropdown), preferred timeline (dropdown), message, file attachment (optional, depends on form service), consent checkbox*.
- Success and error messages shown on the page without a reload.
- Contact details from `company_data.js`: phone, WhatsApp, email, office address, business hours.
- Contact persons from `contactPersons`: photo (or initials), name, role, tap-to-call, WhatsApp and email links. A person with no phone, WhatsApp or email is not shown.
- Repositioned (M9): heading **"Get a Free Consultation"**. Required consent checkbox: *"I agree that Best 1 Malaysia (Marico Business Services Sdn. Bhd.) may share my project details with selected partner contractors so they can contact me about a quotation."* The privacy notice says the same. The office address is shown under Marico's registered name.
- Sent with **Web3Forms** (`enquiry.web3formsAccessKey`); the enquiry arrives by email. Required: name, phone/WhatsApp, consent. On success the visitor goes to `thank-you.html`, which counts the Google Ads form conversion once (sessionStorage flag `leadSubmitted`). On error the message is shown and nothing is counted. Until the access key is set, the form falls back to **"Send via WhatsApp"** (M9 behaviour: phone optional, no form conversion). Visitors can also call or WhatsApp the contact persons directly.
- Conversions (Google Ads): form sent (on `thank-you.html`), any WhatsApp link click, any `tel:` link click. Repeat clicks on the same link within 3 s are ignored. See `assets/js/tracking.js`.
- Google Maps embed.
- Short privacy notice (PDPA 2010): what we collect and why, and that we never sell data.

### 5.6 Terms (`terms.html`) & Privacy (`privacy.html`)

- Plain, readable pages with a contents list; company details filled from `company_data.js` (`legal.js`).
- **Terms:** who we are · what our service is and is not (we refer and coordinate; not a party to the client–contractor contract; contractors are independent; quotations, works and warranties are the contractor's) · partner contractors · fees (*"…may receive a fee from partner contractors for introductions. Our consultation and matching service is free for clients."*) · your part · website content · limitation of liability · changes · governing law (Malaysia) · contact.
- **Privacy (PDPA 2010):** what we collect (form/WhatsApp/calls) and why · shared only with selected partner contractors (with consent) and service providers · never sold · kept up to 2 years after last contact · security · rights (access, correction, withdraw consent) · cookies & third-party content · contact.
- Both carry `<!-- DRAFT: to be reviewed by company secretary / lawyer before launch -->`. Before launch: legal review and a **Bahasa Malaysia** version of the Privacy Notice (PDPA s.7(3)).
- Linked from the footer of every page and from the contact form's consent checkbox.

### 5.7 Shared components

Built by `assets/js/main.js` from `company_data.js` and `services.js`. A page only needs the placeholders `<header id="site-header">`, `<footer id="site-footer">` and optionally `<section data-cta-band>` (see `template.html`). Add `data-header="solid"` to `<body>` on pages without a dark hero.

- **Nav:** white bar with the full-colour Best 1 logo, links right (Home · About · Services · Projects · Contact) + primary button. Soft shadow after scrolling. Hamburger menu on mobile (white panel, no sidebar).
- **Footer:** white logo, short company line, quick links, services pillars, contact details, social icons, then an **"Operated by Marico Business Services Sdn. Bhd."** band (Marico logo + `company.operatorNote` disclosure), then `© <year> <legalName> · SSM <regNo>`.
- **Floating WhatsApp button:** all pages, bottom-right, does not cover content on mobile.

---

## 6. Design Direction (input for M1)

Final values go in `DESIGN_SYSTEM.md` and `assets/css/tokens.css`. Starting proposal:

| Token | Proposal | Use |
|---|---|---|
| Primary dark | Deep navy / charcoal (e.g. `#0F1B2D` or `#1C1C1E`) | Header, footer, hero overlay, headings |
| Accent | Muted gold / bronze (e.g. `#B08D57`) | Primary buttons, highlights, small details only |
| Background | Warm off-white (e.g. `#F7F5F1`) + white | Page and card backgrounds |
| Text | Near-black `#1A1A1A`, secondary grey `#5F6368` | Body copy |
| Display font | Elegant serif (e.g. Playfair Display or Cormorant Garamond) | H1–H2 only |
| Body font | Clean sans-serif (e.g. Inter or Manrope) | Body, nav, buttons |
| Radius | Small (2–6 px): sharp corners read more architectural | Buttons, cards |
| Spacing | 8 px scale; sections 96–128 px tall padding on desktop | Layout |
| Max content width | 1200–1280 px | Layout |

**Buttons:** primary = accent fill, dark text, uppercase small letter-spacing; secondary = outline. Same height everywhere. Visible hover and keyboard-focus states.

**Photography:** consistent colour grading, wide shots of finished spaces, no clutter or workers' rubbish in frame. One great photo beats five average ones.

**Accessibility:** text contrast at least 4.5:1, every image has `alt` text, the whole site works with the keyboard, and animations respect `prefers-reduced-motion`.

---

## 7. Quality Standards (apply to every milestone)

- **Responsive:** test at 360, 768, 1024 and 1440 px widths.
- **Performance:** Lighthouse score ≥ 90 for Performance, Accessibility, Best Practices and SEO.
  - Images in **WebP**, served with `srcset` (e.g. 640 / 1280 / 1920 px wide), `loading="lazy"` below the fold.
  - Hero image ≤ 300 KB; other images ≤ 200 KB.
  - Fonts: at most 2 families, `font-display: swap`, preload the main font.
- **SEO:**
  - Unique `<title>` and meta description per page, one `<h1>` per page.
  - Open Graph + Twitter tags with a 1200×630 share image (shows nicely when shared on Facebook and WhatsApp).
  - Schema.org `ProfessionalService` JSON-LD (never `GeneralContractor`: we are not the contractor) with name, address, phone, hours, area served and the services catalogue, plus `Organization` (Marico), `WebSite` and breadcrumbs. Built from /data by `assets/js/seo.js`.
  - A `<link rel="canonical">` on every page; `noindex` only on 404, coming-soon, template, and projects until real projects exist.
  - `sitemap.xml` and `robots.txt`; submit the sitemap to Google Search Console.
  - Link the site to the Google Business Profile.
- **Browsers:** latest Chrome, Safari (incl. iPhone), Edge, Firefox.
- **No console errors** on any page.

---

## 8. Git Workflow & Deployment

### Branches
- `main` = the live website. **Never commit directly to `main`.**
- One branch per milestone, named `m<number>-<short-name>` (e.g. `m5-landing-page`).
- When a milestone meets its *Definition of Done* (section 9), open a Pull Request and **Squash & Merge** into `main`, with a clear message (e.g. `M5: Landing page`). Delete the branch after merging.

### Deployment (GitHub Pages)
1. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)`.
   Every merge to `main` then publishes automatically (usually within 1–2 minutes).
2. Add a `CNAME` file in the repo root containing only the domain, e.g. `www.ourcompany.com.my`.
3. At the domain registrar's DNS settings:
   - `www` → **CNAME** → `<github-username>.github.io`
   - Root domain (`@`) → **A records** → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Back in Settings → Pages, enter the custom domain and tick **Enforce HTTPS** (available once DNS has propagated, which can take up to 24 hours).

> Do steps 1–4 in **M0** with a simple "Coming soon" page, so the domain and HTTPS are ready before the real pages go live.

---

## 9. Milestones

Each milestone has a branch, a deliverable and a **Definition of Done (DoD)**. A milestone is not finished until its DoD is met.

| # | Milestone | Deliverable | Definition of Done |
|---|---|---|---|
| **M0** | Repo, hosting & domain setup | Repo with folder structure, `CNAME`, "Coming soon" `index.html` | Coming-soon page loads on the real domain over HTTPS |
| **M1** | Design system | `DESIGN_SYSTEM.md` + `tokens.css`: colours, typography scale, spacing, buttons, cards, form fields, icon style | A test page shows every component; contrast checked |
| **M2** | Media & assets | Logo family (SVG + PNG), favicon set, OG share image, icons, `project_data.js` with a demo project + data-driven Our Projects page. Project photos are added later by the owner. | All files in `assets/media/`, named in lowercase-with-dashes, sizes within limits |
| **M3** | Data files | `company_data.js`, `services.js` filled with real content (projects are added to `project_data.js` over time) | No placeholder text remains except fields marked "pending" |
| **M4** | Layout shell | Nav (desktop + mobile menu), footer, floating WhatsApp button, page template, `404.html` | Works on all 4 test widths; all links and WhatsApp button work |
| **M5** | Landing page | All 9 sections in 5.1 | DoD of section 7 met for this page |
| **M6** | About Us page (repositioned) | Sections in 5.2, referral & consultancy wording | Same as above |
| **M7** | Services page | Data-driven page with pillar filter + WhatsApp per category | Filter + URL hash work; every category's WhatsApp link opens with the right text |
| **M8** | Projects page | Move the M2 Our Projects page into the M4 shell; add real projects as they arrive | All projects display; gallery works on mobile |
| **M9** | Contact Us page | Consultation form sent via WhatsApp, contact persons, map, details, privacy notice | A test request opens WhatsApp with all details filled in |
| **M10** | Final touch & revision | Revision pass over the whole site: apply the referral-model wording to pages built before M6 (landing page, header, footer, 404), footer operator disclosure + Terms & Privacy pages, resolve every `CONFIRM WITH OWNER` item, consistent wording and visuals across pages, owner's review notes | Wording audit finds no claim that we are the contractor; every page has the footer disclosure and Terms/Privacy links; all 4 test widths checked; owner signs off |
| **M11** | SEO, analytics & launch QA | Meta/OG tags, JSON-LD, sitemap, robots, GA4 + Meta Pixel, Lighthouse checks, cross-browser test | Lighthouse ≥ 90 on every page; Search Console verified; site announced on Facebook |
| **M12** | Service pages, Bahasa Malaysia & reviews | One page per main service (own title, description and searches, e.g. "office renovation KL"), a Bahasa Malaysia version of the site (incl. the PDPA privacy notice), Google reviews on the site | Each service page indexed in Search Console; BM pages linked with `hreflang`; referral wording audit passes on every new page |

### Suggested schedule (fits the 15-day business plan, website days 8–15)

M0–M3 can start earlier, in parallel with collecting project photos (business plan steps 1–2).

| Day | Milestones |
|---|---|
| 8 | M0, M1 |
| 9 | M2, M3 |
| 10 | M4 |
| 11 | M5 |
| 12 | M6, M7 |
| 13 | M8 |
| 14 | M9 |
| 15 | M10, M11 → launch |

---

## 10. Content Checklist (collect before M3)

- [ ] Final company legal name, SSM number, CIDB grade (brand name: **Best 1 Malaysia**)
- [ ] Office address, phone, WhatsApp number, company email (use the company domain, not Gmail)
- [x] Logo files (supplied as PNG; vector versions traced in M2)
- [ ] 6–15 completed projects: photos, location, year, size, duration, scope, short summary
- [ ] Client permission for any names, logos or testimonials
- [ ] 2–3 testimonials
- [ ] Real company stats (projects, years, sq ft, team size)
- [ ] Mission, vision, short company history
- [ ] Leadership names, roles and photos (optional)
- [ ] Facebook / Instagram / LinkedIn page links
