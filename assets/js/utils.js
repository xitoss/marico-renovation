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

/** Address as lines, skipping empty parts: ["line1", "line2", "47300 Petaling Jaya", "Selangor, Malaysia"] */
export function addressLines(a = company.address || {}) {
  return [
    a.line1,
    a.line2,
    [a.postcode, a.city].filter(has).join(" "),
    [a.state, a.country].filter(has).join(", "),
  ].filter(has);
}
