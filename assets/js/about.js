/* ==========================================================================
   About Us page — fills each section from data/company_data.js.
   A section with nothing to show is removed (never shown empty).

   Wording: Best 1 Malaysia is a consultancy & referral service operated by
   Marico Business Services. Works are done by independent, CIDB-registered
   partner contractors. Never present us as the contractor.
   ========================================================================== */

import { company, about } from "../../data/company_data.js";
import { el, icon, url, has, asList, initReveal, addressLines } from "./utils.js";

const $ = (id) => document.getElementById(id);
const removeSection = (id) => $(id)?.remove();

/* ---- 1. Hero photo (optional) ------------------------------------------ */
function renderHero() {
  if (!has(about.heroImage)) return;
  const hero = $("about-hero");
  hero.classList.add("page-hero--photo");
  hero.prepend(el("div", { class: "page-hero__media" },
    el("img", { src: url(about.heroImage), alt: about.heroImageAlt || "", fetchpriority: "high", width: 1920, height: 1280 })));
}

/* ---- 2. Who we are ------------------------------------------------------ */
function renderWho() {
  const text = asList(about.whoWeAre).filter(has);
  const points = asList(about.highlights).filter((h) => h && has(h.text));
  if (!text.length) return removeSection("who");
  $("who-text").replaceChildren(...text.map((p) => el("p", { text: p })));
  if (points.length) {
    $("who-points").replaceChildren(...points.map((h) => el("li", {}, icon(h.icon || "check"), h.text)));
  } else $("who-points").remove();
}

/* ---- 3. Backed by Marico Business Services ----------------------------- */
function renderOperator() {
  const op = about.operator;
  if (!op || !has(op.name)) return removeSection("operator");

  const logo = has(op.logo) && el("img", { src: url(op.logo), alt: `${op.name} logo`, width: 348, height: 600, loading: "lazy" });
  if (logo) {
    $("operator-logo").append(has(op.url)
      ? el("a", { href: op.url, target: "_blank", rel: "noopener", "aria-label": `${op.name} website (opens in a new tab)` }, logo)
      : logo);
  } else {
    $("operator-logo").remove();
    $("operator").querySelector(".operator").classList.add("operator--no-logo");
  }

  $("operator-text").replaceChildren(
    ...asList(op.text).filter(has).map((p) => el("p", { text: p })),
    has(op.url) && el("a", { class: "link-arrow", href: op.url, target: "_blank", rel: "noopener" },
      `Visit ${op.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}`, icon("arrow-up-right"))
  );
}

/* ---- 3b. Other Marico businesses (small, secondary block) ------------- */
const initials = (name) => name.split(/\s+/).filter((w) => /^[A-Za-z0-9]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
const domain = (href) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");

function renderGroup() {
  const list = asList(about.operator?.businesses).filter((b) => b && has(b.name));
  if (!$("group")) return;               // Marico section hidden
  if (!list.length) return $("group").remove();
  $("group-list").replaceChildren(...list.map((b) => {
    const content = [
      el("span", { class: "venture__logo" },
        has(b.logo)
          ? el("img", { src: url(b.logo), alt: "", loading: "lazy", decoding: "async" })
          : el("span", { class: "venture__initials", "aria-hidden": "true", text: initials(b.name) })),
      el("span", { class: "venture__body" },
        has(b.category) && el("span", { class: "venture__category", text: b.category }),
        el("span", { class: "venture__name", text: b.name }),
        has(b.text) && el("span", { class: "venture__text", text: b.text }),
        has(b.url) && el("span", { class: "venture__link" }, domain(b.url), icon("arrow-up-right"),
          el("span", { class: "visually-hidden", text: " (opens in a new tab)" }))),
    ];
    return el("li", { class: "reveal" }, has(b.url)
      ? el("a", { class: "venture", href: b.url, target: "_blank", rel: "noopener" }, content)
      : el("div", { class: "venture" }, content));
  }));
}

/* ---- 4. Our approach ---------------------------------------------------- */
function renderValues() {
  const values = asList(about.values).filter((v) => v && has(v.title));
  if (!values.length) return removeSection("approach");
  $("value-list").replaceChildren(...values.map((v) =>
    el("div", { class: "feature reveal" },
      icon(v.icon || "check", "icon icon--lg icon-accent"),
      el("h3", { text: v.title }),
      has(v.text) && el("p", { text: v.text }))));
}

/* ---- 5. How we choose our partners ------------------------------------- */
function renderPartnerChecks() {
  const checks = asList(about.partnerChecks).filter(has);
  if (!checks.length) return removeSection("partners");
  $("check-list").replaceChildren(...checks.map((c) => el("li", {}, icon("check"), c)));
}

/* ---- 6. Company details (Companies Act 2016 s.30) ---------------------- */
function renderCompany() {
  const address = addressLines();
  const rows = [
    ["Registered name", company.legalName],
    ["Company No.", company.regNo],
    ["Registered address", address.length ? address.map((line, i) => [i ? el("br") : null, line]) : ""],
    ["Website brand", company.brandName],
  ].filter(([, v]) => has(v));
  if (!rows.length) return removeSection("company");
  $("company-list").replaceChildren(...rows.map(([label, value]) =>
    el("div", {}, el("dt", { text: label }), el("dd", {}, value))));
}

/* ---- Start -------------------------------------------------------------- */
renderHero();
renderWho();
renderOperator();
renderGroup();
renderValues();
renderPartnerChecks();
renderCompany();
initReveal(document);
