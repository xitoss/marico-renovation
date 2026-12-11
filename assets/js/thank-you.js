/* ==========================================================================
   Thank-you page.
   1. Counts the form conversion once per sent form: contact.js sets
      sessionStorage "leadSubmitted" just before redirecting here. The flag
      is removed at once, so a refresh, the back button or opening this page
      directly counts nothing.
   2. Adds the WhatsApp and phone buttons from data/company_data.js.
   ========================================================================== */

import { company } from "../../data/company_data.js";
import { el, icon, has, whatsappLink, telLink } from "./utils.js";
import { trackConversion } from "./tracking.js";

/* ---- 1. Conversion ------------------------------------------------------ */
const FLAG = "leadSubmitted";
let submitted = false;
try {
  submitted = sessionStorage.getItem(FLAG) === "1";
  sessionStorage.removeItem(FLAG);
} catch { /* storage blocked: count nothing */ }
if (submitted) trackConversion("formSubmit", { page: location.pathname });

/* ---- 2. Buttons --------------------------------------------------------- */
const actions = document.getElementById("thank-you-actions");
const wa = whatsappLink(), tel = telLink();
actions.prepend(...[
  wa && el("a", { class: "btn btn--primary", href: wa, target: "_blank", rel: "noopener" },
    icon("whatsapp"), "WhatsApp us"),
  tel && el("a", { class: "btn btn--secondary", href: tel }, icon("phone"), has(company.phone) ? `Call ${company.phone}` : "Call us"),
].filter(Boolean));
