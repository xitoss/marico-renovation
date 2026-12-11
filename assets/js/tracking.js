/* ==========================================================================
   Tracking — imported by main.js, so it runs on every page.
   All IDs come from data/tracking.js. Nothing is loaded, and nothing is
   sent, for an ID that is "" or still contains XXXX.

   1. Loads the Google tag (Google Ads + GA4) and the Meta Pixel, only on the
      live site, or anywhere when tracking.debug is true.
   2. trackConversion(name): one Google Ads conversion, plus the matching
      GA4 and Meta events. Names: "formSubmit" | "whatsappClick" | "phoneClick".
        formSubmit     fired by thank-you.js, once per sent form
        whatsappClick  any link to wa.me / api.whatsapp.com / whatsapp://
        phoneClick     any tel: link
   3. One click listener on document, so links rendered later from /data
      (services page, contact persons, floating button) are counted too.
      It never blocks or delays the link.
   ========================================================================== */

import { tracking } from "../../data/tracking.js";
import { site } from "../../data/company_data.js";

/* ---- Which IDs are real? ----------------------------------------------- */
const isReal = (id) => typeof id === "string" && id.trim() !== "" && !/XXXX/i.test(id);

const ADS = isReal(tracking.googleAdsId) ? tracking.googleAdsId.trim() : "";
const GA4 = isReal(tracking.ga4Id) ? tracking.ga4Id.trim() : "";
const PIXEL = isReal(tracking.metaPixelId) ? tracking.metaPixelId.trim() : "";
const DEBUG = tracking.debug === true;

function onLiveSite() {
  try { return location.hostname === new URL(site.url).hostname; } catch { return false; }
}

// Off when disabled, and on local previews unless debug is on.
const ACTIVE = tracking.enabled === true && (onLiveSite() || DEBUG);

const log = (...args) => { if (DEBUG) console.debug("[tracking]", ...args); };

/* GA4 / Meta event for each conversion */
const EVENTS = {
  formSubmit:    { ga4: "generate_lead",  meta: "Lead" },
  whatsappClick: { ga4: "whatsapp_click", meta: "Contact" },
  phoneClick:    { ga4: "phone_click",    meta: "Contact" },
};

/* ---- Loaders ------------------------------------------------------------ */
function loadScript(src) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.append(s);
}

function loadGoogleTag() {
  const first = ADS || GA4;                  // the tag loads for Ads, or for GA4 alone
  if (!first) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  if (ADS) window.gtag("config", ADS);
  if (GA4) window.gtag("config", GA4);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(first)}`);
  log("Google tag loaded", { ads: ADS || "(off)", ga4: GA4 || "(off)" });
}

function loadMetaPixel() {
  if (!PIXEL) return;
  /* Meta's standard loader, rewritten readably */
  if (!window.fbq) {
    const fbq = function fbq() {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    };
    window.fbq = fbq;
    window._fbq = fbq;
    fbq.push = fbq; fbq.loaded = true; fbq.version = "2.0"; fbq.queue = [];
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
  }
  window.fbq("init", PIXEL);
  window.fbq("track", "PageView");
  log("Meta Pixel loaded", PIXEL);
}

/* ---- Events ------------------------------------------------------------- */
/** Send a GA4 event. Safe to call when GA4 is off. */
export function trackEvent(name, params = {}) {
  if (!ACTIVE || !GA4 || typeof window.gtag !== "function") return;
  window.gtag("event", name, { send_to: GA4, transport_type: "beacon", ...params });
  log("GA4 event", name, params);
}

/** Count one conversion: "formSubmit" | "whatsappClick" | "phoneClick". */
export function trackConversion(name, params = {}) {
  if (!ACTIVE) return;
  const sendTo = tracking.conversions?.[name];
  if (ADS && isReal(sendTo) && typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: sendTo.trim(), transport_type: "beacon" });
    log("Ads conversion", name, sendTo);
  }
  const ev = EVENTS[name];
  if (!ev) return;
  trackEvent(ev.ga4, params);
  if (PIXEL && typeof window.fbq === "function") {
    window.fbq("track", ev.meta, { method: name });
    log("Meta event", ev.meta, name);
  }
}

/* ---- WhatsApp & phone clicks ------------------------------------------- */
const WHATSAPP = /^(https:\/\/wa\.me\/|https:\/\/api\.whatsapp\.com\/|whatsapp:\/\/)/i;
const REPEAT_MS = 3000;
const lastClick = new Map();                 // href → time of last counted click

function trackContactClicks() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a) return;
    const href = (a.getAttribute("href") || "").trim();
    let name = "";
    if (WHATSAPP.test(href)) name = "whatsappClick";
    else if (/^tel:/i.test(href)) name = "phoneClick";
    else if (/^mailto:/i.test(href)) { trackEvent("email_click"); return; }   // GA4 only, not an Ads conversion
    if (!name) return;

    const now = Date.now();
    if (now - (lastClick.get(href) || 0) < REPEAT_MS) { log("repeat click ignored", href); return; }
    lastClick.set(href, now);
    trackConversion(name, { link_text: a.textContent.trim().slice(0, 60), page: location.pathname });
  }, { capture: true, passive: true });
}

/* ---- Start -------------------------------------------------------------- */
if (ACTIVE) {
  loadGoogleTag();
  loadMetaPixel();
  trackContactClicks();
} else if (DEBUG) {
  log("tracking off (enabled is false)");
}
