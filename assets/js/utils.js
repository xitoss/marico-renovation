/* ==========================================================================
   Shared helpers used by main.js and the page renderers.
   ========================================================================== */

import { company } from "../../data/company_data.js";

/* Site root, worked out from this file's own location (assets/js/utils.js).
   Makes every link and asset path work from any URL, including the 404 page
   (GitHub Pages serves it for /any/missing/path) and local previews. */
export const ROOT = new URL("../../", import.meta.url);

/** Absolute URL for a site path like "contact.html" or "assets/media/x.svg". */
export function url(path = "") {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return new URL(path, ROOT).href;
}

export const has = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== "");
export const asList = (v) => (Array.isArray(v) ? v : has(v) ? [v] : []);

/* ---- DOM ----------------------------------------------------------------
   Text always goes in via textContent, so data can never inject HTML. */
export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false || child === "") continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

const SVG_NS = "http://www.w3.org/2000/svg";

/** <svg><use href="sprite.svg#name"></svg>. Brand icons (whatsapp…) are filled. */
const BRANDS = new Set(["whatsapp", "facebook", "instagram", "linkedin", "tiktok", "youtube"]);
export function icon(name, cls = "icon") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", BRANDS.has(name) ? `${cls} icon--brand`.trim() : cls);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const use = document.createElementNS(SVG_NS, "use");
  use.setAttribute("href", `${url("assets/media/icons/sprite.svg")}#${name}`);
  svg.append(use);
  return svg;
}

/* ---- Contact links ------------------------------------------------------ */
export function whatsappLink(text = company.whatsappText) {
  const number = String(company.whatsapp || "").replace(/\D/g, "");
  if (!number) return "";
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function telLink() {
  const n = String(company.phoneLink || company.phone || "").replace(/[^\d+]/g, "");
  return n ? `tel:${n}` : "";
}

export function mailLink() {
  return has(company.email) ? `mailto:${company.email}` : "";
}

/** Credentials for the home trust bar and the About page:
    SSM · CIDB grade · years in business · company.credentials. Empty values skipped. */
export function credentialItems() {
  const years = Number(company.yearFounded) ? new Date().getFullYear() - Number(company.yearFounded) : 0;
  return [
    has(company.regNo) && { label: "SSM Registered", value: company.regNo, icon: "file-text" },
    has(company.cidbGrade) && { label: "CIDB Registered", value: `Grade ${company.cidbGrade}`, icon: "badge-check" },
    years > 0 && { label: `Since ${company.yearFounded}`, value: `${years}+ years in business`, icon: "award" },
    ...(company.credentials || []).filter((c) => has(c?.value)),
  ].filter(Boolean);
}

/** Address as lines, skipping empty parts: ["line1", "line2", "47300 Petaling Jaya", "Selangor, Malaysia"] */
export function addressLines(a = company.address || {}) {
  return [
    a.line1,
    a.line2,
    [a.postcode, a.city].filter(has).join(" "),
    [a.state, a.country].filter(has).join(", "),
  ].filter(has);
}

/* ---- Scroll reveal -------------------------------------------------------
   Elements with class="reveal" fade up once they scroll into view.
   Call again after rendering new content: already-handled elements are skipped. */
let revealObserver = null;
export function initReveal(root = document) {
  const items = [...root.querySelectorAll(".reveal:not([data-reveal])")];
  if (!items.length) return;
  items.forEach((n) => n.setAttribute("data-reveal", ""));
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  revealObserver ??= new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); revealObserver.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach((n) => revealObserver.observe(n));
}
