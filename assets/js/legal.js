/* ==========================================================================
   Terms & Privacy pages — fills company details from data/company_data.js
   so they are typed once:  <span data-company="legalName"></span>
   Fields: brandName, legalName, regNo, email, phone, whatsapp, address, website
   ========================================================================== */

import { company, site } from "../../data/company_data.js";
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
