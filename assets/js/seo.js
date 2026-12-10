/* ==========================================================================
   SEO & analytics — imported by main.js, runs on every page.

   1. Structured data (Schema.org JSON-LD) for Google, built from /data so
      the phone, address, hours and services are never typed twice.
      Google reads JSON-LD added by JavaScript (check a page with
      https://search.google.com/test/rich-results).
      Type: ProfessionalService (a LocalBusiness), NOT GeneralContractor:
      Best 1 Malaysia is a consultancy & referral service, the works are done
      by partner contractors (see docs / PROJECT_SPEC §0).
   2. Google Analytics 4 + Meta Pixel, only when their IDs are set in
      company_data.js → analytics. Nothing loads while the IDs are "".
   3. Lead events: taps on WhatsApp, phone and email links, plus the enquiry
      form (contact.js calls track()). Shown in GA4 as "generate_lead" and
      in Meta as "Contact".

   Title, description, canonical and Open Graph tags stay in each page's
   HTML <head>: they must be there before any script runs.
   ========================================================================== */

import { company, site, about, analytics } from "../../data/company_data.js";
import { pillars } from "../../data/services.js";
import { has } from "./utils.js";

const SITE = String(site.url || "").replace(/\/+$/, "");
const abs = (path = "") => `${SITE}/${String(path).replace(/^\/+/, "")}`;
const ID = { business: abs("#business"), org: abs("#organization"), website: abs("#website") };

/* ---- Helpers ------------------------------------------------------------ */
const clean = (obj) => {
  // Drop empty values so Google never sees "" or [] fields.
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0)) delete obj[k];
  }
  return obj;
};

/** Current page file, e.g. "services.html" ("" for the home page). */
function pageFile() {
  const f = location.pathname.split("/").pop() || "";
  if (f === "" || f === "index.html") return "";
  return f.endsWith(".html") ? f : `${f}.html`;
}

/** "Monday – Friday" + "9:00 am – 6:00 pm" → openingHoursSpecification. */
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
function to24h(t) {
  const m = String(t).trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if (!m) return null;
  let h = Number(m[1]);
  const min = m[2] || "00";
  const ap = (m[3] || "").toLowerCase();
  if (ap === "pm" && h < 12) h += 12;
  if (ap === "am" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}
function openingHours() {
  const out = [];
  for (const { days = "", time = "" } of company.hours || []) {
    const [open, close] = String(time).split(/\s*[–-]\s*/).map(to24h);
    if (!open || !close) continue;                    // "Closed" or unreadable: skip
    const found = DAYS.filter((d) => days.includes(d));
    let dayList = found;
    if (found.length === 2 && /[–-]/.test(days)) {    // a range: "Monday – Friday"
      dayList = DAYS.slice(DAYS.indexOf(found[0]), DAYS.indexOf(found[1]) + 1);
    }
    if (dayList.length) out.push({ "@type": "OpeningHoursSpecification", dayOfWeek: dayList, opens: open, closes: close });
  }
  return out;
}

/** Latitude / longitude from the Google Maps embed link (…!2d<lng>!3d<lat>…). */
function geo() {
  const m = String(company.mapEmbedUrl || "").match(/!2d(-?[\d.]+)!3d(-?[\d.]+)/);
  return m ? { "@type": "GeoCoordinates", latitude: Number(m[2]), longitude: Number(m[1]) } : undefined;
}

function postalAddress() {
  const a = company.address || {};
  return clean({
    "@type": "PostalAddress",
    streetAddress: [a.line1, a.line2].filter(has).join(", "),
    addressLocality: a.city,
    addressRegion: a.state,
    postalCode: a.postcode,
    addressCountry: "MY",
  });
}

/** Services catalogue: one entry per category, grouped by pillar. */
function offerCatalog() {
  return {
    "@type": "OfferCatalog",
    name: "Building & renovation consultancy and contractor matching",
    itemListElement: pillars.map((p) => ({
      "@type": "OfferCatalog",
      name: p.title,
      description: p.summary,
      url: abs(`services.html#${p.id}`),
      itemListElement: (p.categories || []).map((c) => ({
        "@type": "Offer",
        itemOffered: clean({
          "@type": "Service",
          name: c.title,
          description: (c.services || []).join(", "),
          url: abs(`services.html#${c.id}`),
          areaServed: (company.serviceAreas || []).map((name) => ({ "@type": "AdministrativeArea", name })),
        }),
      })),
    })),
  };
}

/* ---- Graph -------------------------------------------------------------- */
function buildGraph() {
  const op = about?.operator || {};
  const sameAs = Object.values(company.social || {}).filter(has);

  const organization = clean({
    "@type": "Organization",
    "@id": ID.org,
    name: op.name || company.legalName,
    legalName: company.legalName,
    url: op.url,
    logo: has(op.logo) ? abs(op.logo) : undefined,
    identifier: has(company.regNo) ? { "@type": "PropertyValue", propertyID: "SSM Company No.", value: company.regNo } : undefined,
    // company.social currently holds Marico's own pages. When Best 1 Malaysia
    // gets its own Facebook / Instagram etc., list those under business.sameAs.
    sameAs,
  });

  const business = clean({
    "@type": "ProfessionalService",
    "@id": ID.business,
    name: company.brandName,
    alternateName: "Best1 Malaysia",
    slogan: company.tagline,
    description: company.description,
    url: abs(""),
    logo: abs("assets/media/brand/logo.png"),
    image: abs(site.ogImage || "assets/media/brand/og-image.jpg"),
    telephone: company.phoneLink || company.phone,
    email: company.email,
    address: postalAddress(),
    geo: geo(),
    hasMap: company.mapLink,
    openingHoursSpecification: openingHours(),
    areaServed: (company.serviceAreas || []).map((name) => ({ "@type": "AdministrativeArea", name })),
    knowsAbout: ["Renovation", "Construction", "Commercial fit-out", "Interior design", "CIDB-registered contractors"],
    parentOrganization: { "@id": ID.org },
    contactPoint: clean({
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: company.phoneLink || company.phone,
      email: company.email,
      areaServed: "MY",
      availableLanguage: ["English", "Malay"],
    }),
    hasOfferCatalog: offerCatalog(),
  });

  const website = {
    "@type": "WebSite",
    "@id": ID.website,
    url: abs(""),
    name: company.brandName,
    inLanguage: "en-MY",
    publisher: { "@id": ID.business },
  };

  const file = pageFile();
  const canonical = document.querySelector('link[rel="canonical"]')?.href || abs(file);
  const webpage = clean({
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
    isPartOf: { "@id": ID.website },
    about: { "@id": ID.business },
    inLanguage: "en-MY",
  });

  const graph = [business, organization, website, webpage];

  // Breadcrumb on inner pages: Home › Page
  if (file) {
    const links = [...(site.nav || []), ...(site.legalLinks || [])];
    const label = links.find((l) => l.href.split("#")[0] === file)?.label
      || document.querySelector("h1")?.textContent?.trim() || document.title;
    webpage.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: abs("") },
        { "@type": "ListItem", position: 2, name: label, item: canonical },
      ],
    };
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

function addStructuredData() {
  // Not on pages kept out of Google (404, coming soon, template, …)
  const robots = document.querySelector('meta[name="robots"]')?.content || "";
  if (/noindex/i.test(robots)) return;
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(buildGraph());
  document.head.append(script);
}

/* ==========================================================================
   Analytics
   ========================================================================== */
const GA = String(analytics?.ga4MeasurementId || "").trim();
const PIXEL = String(analytics?.metaPixelId || "").trim();
const onLiveSite = () => SITE && location.origin === new URL(SITE).origin;

function loadScript(src) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.append(s);
}

function initAnalytics() {
  if (!onLiveSite()) return;                     // never count local previews
  if (GA) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA)}`);
  }
  if (PIXEL) {
    /* Meta's standard loader, rewritten readably */
    const fbq = function fbq() {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    };
    if (!window.fbq) {
      window.fbq = fbq;
      window._fbq = fbq;
      fbq.push = fbq; fbq.loaded = true; fbq.version = "2.0"; fbq.queue = [];
      loadScript("https://connect.facebook.net/en_US/fbevents.js");
    }
    window.fbq("init", PIXEL);
    window.fbq("track", "PageView");
  }
}

/**
 * Record a lead. method: "whatsapp" | "phone" | "email" | "enquiry_form".
 * Safe to call when analytics is off.
 */
export function track(method, details = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", { method, page: location.pathname, ...details });
  }
  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact", { method });
  }
}

function trackContactClicks() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp", { link_text: a.textContent.trim().slice(0, 60) });
    else if (href.startsWith("tel:")) track("phone");
    else if (href.startsWith("mailto:")) track("email");
  }, { capture: true });
}

/* ---- Start -------------------------------------------------------------- */
addStructuredData();
initAnalytics();
trackContactClicks();
