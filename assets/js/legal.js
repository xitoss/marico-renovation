/* ==========================================================================
   Terms & Privacy pages — fills company details from data/company_data.js
   so they are typed once:  <span data-company="legalName"></span>
   Fields: brandName, legalName, regNo, email, phone, whatsapp, address, website
   Privacy cookies section: <p data-analytics="ads|ga4|pixel|any|none"> is kept
   only when it matches the IDs set in data/tracking.js.
   ========================================================================== */

import { company, site } from "../../data/company_data.js";
import { tracking } from "../../data/tracking.js";
import { el, has, mailLink, telLink, whatsappLink, addressLines } from "./utils.js";

const fields = {
  brandName: () => company.brandName,
  legalName: () => company.legalName,
  regNo:     () => company.regNo,
  email:     () => has(company.email) && el("a", { class: "link", href: mailLink(), text: company.email }),
  phone:     () => has(company.phone) && el("a", { class: "link", href: telLink(), text: company.phone }),
  whatsapp:  () => whatsappLink() && el("a", { class: "link", href: whatsappLink(), target: "_blank", rel: "noopener", text: "WhatsApp" }),
  address:   () => addressLines().join(", "),
  website:   () => site.url.replace(/^https?:\/\//, ""),
};

document.querySelectorAll("[data-company]").forEach((node) => {
  const value = fields[node.dataset.company]?.();
  if (value) node.replaceChildren(value);
  else node.closest("[data-optional]")?.remove();
});

/* ---- Cookies section matches the analytics actually loaded ------------- */
// Same rule as tracking.js: "" or an ID still containing XXXX counts as off.
const real = (id) => tracking.enabled === true && has(id) && !/XXXX/i.test(id);
const on = {
  ads:   real(tracking.googleAdsId),
  ga4:   real(tracking.ga4Id),
  pixel: real(tracking.metaPixelId),
};
on.google = on.ads || on.ga4;
on.any = on.google || on.pixel;
on.none = !on.any;
document.querySelectorAll("[data-analytics]").forEach((node) => {
  if (!on[node.dataset.analytics]) node.remove();
});
