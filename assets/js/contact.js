/* ==========================================================================
   Contact page — consultation form, contact persons, company details, map.
   Everything comes from data/company_data.js (enquiry, contactPersons,
   company) and data/services.js (project types).

   Sending: no email service. "Send via WhatsApp" opens WhatsApp to
   company.whatsapp with the visitor's details filled in.
   ========================================================================== */

import { company, enquiry, contactPersons } from "../../data/company_data.js";
import { pillars } from "../../data/services.js";
import { el, icon, url, has, asList, whatsappLink, telLink, mailLink, addressLines } from "./utils.js";
import { track } from "./seo.js";

const $ = (id) => document.getElementById(id);
const form = $("enquiry-form");
const status = $("form-status");

/* ---- Dropdowns, consent and privacy text ------------------------------- */
function options(select, items, placeholder) {
  select.replaceChildren(
    el("option", { value: "", text: placeholder }),
    ...items.filter(has).map((v) => el("option", { value: v, text: v })));
}

function fillForm() {
  options($("f-type"), [...pillars.map((p) => p.title), "Other / not sure"], "Select a project type");
  options($("f-budget"), asList(enquiry.budgetRanges), "Select a range");
  options($("f-timeline"), asList(enquiry.timelines), "Select a timeline");
  $("consent-text").textContent = enquiry.consentText;
  $("privacy-text").textContent = enquiry.privacyNotice;

  // services.html can link here as contact.html?type=<pillar id>
  const type = pillars.find((p) => p.id === new URLSearchParams(location.search).get("type"));
  if (type) $("f-type").value = type.title;
}

/* ---- Validation --------------------------------------------------------- */
const MESSAGES = {
  name: "Please enter your name.",
  phone: "Please check the phone number, e.g. 012-345 6789.",
  email: "Please enter a valid email address, e.g. name@company.com.",
  consent: "Please tick this box so we can pass your details to our partner contractors.",
};

function setError(input, message) {
  const field = input.closest(".field");
  let error = field.querySelector(".field__error");
  if (!message) {
    field.classList.remove("field--invalid");
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    error?.remove();
    return;
  }
  if (!error) {
    error = el("p", { class: "field__error", id: `${input.id}-error` });
    field.append(error);
  }
  error.textContent = message;
  field.classList.add("field--invalid");
  input.setAttribute("aria-invalid", "true");
  input.setAttribute("aria-describedby", error.id);
}

function check(input) {
  let message = "";
  if (input.type === "checkbox") message = input.checked ? "" : MESSAGES[input.name];
  else if (input.required && !input.value.trim()) message = MESSAGES[input.name];
  else if (input.name === "phone" && input.value.trim() && input.value.replace(/\D/g, "").length < 9) message = MESSAGES.phone;
  else if (input.type === "email" && input.value.trim() && !input.checkValidity()) message = MESSAGES.email;
  setError(input, message);
  return !message;
}


/* ---- Sending ------------------------------------------------------------ */
const LABELS = {
  name: "Name", company: "Company", phone: "Phone", email: "Email", project_type: "Project type",
  location: "Project location", budget: "Budget", timeline: "Timeline", message: "Message",
};

function details() {
  const data = new FormData(form);
  return Object.entries(LABELS).map(([key, label]) => [label, String(data.get(key) || "").trim()]).filter(([, v]) => v);
}

function send() {
  const text = [enquiry.whatsappIntro, "", ...details().map(([k, v]) => `${k}: ${v}`)].join("\n");
  const wa = whatsappLink(text);
  if (!wa) throw new Error("No WhatsApp number in company_data.js");
  track("enquiry_form", { project_type: String(new FormData(form).get("project_type") || "") });
  // Must run straight from the click, or browsers block the new tab.
  // (No "noopener" feature here: with it, window.open always returns null.)
  const win = window.open(wa, "_blank");
  if (win) win.opener = null;
  else location.href = wa;                              // pop-up blocked: open in this tab
  return enquiry.successMessage;
}

function showStatus(type, text) {
  const extra = type === "error" && whatsappLink()
    ? [" ", el("a", { class: "link", href: whatsappLink(), target: "_blank", rel: "noopener", text: "WhatsApp us" })]
    : [];
  status.replaceChildren(el("div", { class: `alert alert--${type}` }, text, ...extra));
  status.firstChild.setAttribute("tabindex", "-1");
  status.firstChild.focus();
}

function initForm() {
  fillForm();
  // Re-check a field as soon as the visitor fixes it
  [...form.querySelectorAll("[required], #f-phone, #f-email")].forEach((input) =>
    input.addEventListener(input.type === "checkbox" ? "change" : "blur", () => {
      if (input.closest(".field--invalid") || input.value) check(input);
    }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Check required fields, plus phone/email if the visitor filled them in
    const toCheck = [...form.querySelectorAll("[required], #f-phone, #f-email")];
    const invalid = toCheck.filter((input) => !check(input));
    if (invalid.length) { invalid[0].focus(); return; }
    try {
      showStatus("success", send());                    // keep the form filled in, in case they come back
    } catch (err) {
      console.error("Form not sent:", err);
      showStatus("error", enquiry.errorMessage);
    }
  });
}

/* ---- Contact persons ---------------------------------------------------- */
const initials = (name) => name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
const digits = (v) => String(v || "").replace(/\D/g, "");

function renderPeople() {
  // A person is shown only with at least one way to reach them
  const people = asList(contactPersons).filter((p) => p && p.published !== false && has(p.name) &&
    (has(p.phone) || has(p.whatsapp) || has(p.email)));
  if (!people.length) return $("people").remove();
  $("people-list").replaceChildren(...people.map((p) => {
    const actions = [
      has(p.phone) && el("a", { class: "person__action", href: `tel:+${digits(p.phone).replace(/^0/, "60")}` }, icon("phone"), p.phone),
      has(p.whatsapp) && el("a", { class: "person__action", href: `https://wa.me/${digits(p.whatsapp)}?text=${encodeURIComponent(company.whatsappText || "")}`, target: "_blank", rel: "noopener" }, icon("whatsapp"), "WhatsApp"),
      has(p.email) && el("a", { class: "person__action", href: `mailto:${p.email}` }, icon("mail"), p.email),
    ];
    return el("li", { class: "person" },
      el("div", { class: "person__photo" },
        has(p.photo)
          ? el("img", { src: url(p.photo), alt: "", width: 96, height: 96, loading: "lazy" })
          : el("span", { "aria-hidden": "true", text: initials(p.name) })),
      el("div", { class: "person__body" },
        el("h3", { class: "person__name", text: p.name }),
        has(p.role) && el("p", { class: "person__role", text: p.role }),
        el("div", { class: "person__actions" }, actions)));
  }));
}

/* ---- Company contact details ------------------------------------------- */
function renderDetails() {
  const tel = telLink(), wa = whatsappLink(), mail = mailLink(), address = addressLines();
  const row = (ic, label, content) => content && el("li", { class: "details__item" },
    icon(ic), el("div", {}, el("span", { class: "details__label", text: label }), content));
  $("details-list").replaceChildren(...[
    row("phone", "Phone", tel && el("a", { href: tel, text: company.phone })),
    row("whatsapp", "WhatsApp", wa && el("a", { href: wa, target: "_blank", rel: "noopener", text: "Chat with us" })),
    row("mail", "Email", mail && el("a", { href: mail, text: company.email })),
    row("map-pin", "Office", address.length > 0 && el("address", {},
      has(company.legalName) && el("strong", { text: company.legalName }),
      address.map((line) => [el("br"), line]),
      has(company.mapLink) && [el("br"), el("a", { class: "link-arrow", href: company.mapLink, target: "_blank", rel: "noopener" }, "Get directions", icon("arrow-up-right"))])),
    row("clock", "Office hours", asList(company.hours).length > 0 && el("span", {},
      company.hours.map((h, i) => [i ? el("br") : null, `${h.days}: ${h.time}`]))),
  ].filter(Boolean));
}

/* ---- Map ---------------------------------------------------------------- */
function renderMap() {
  if (!has(company.mapEmbedUrl)) return $("map").remove();
  $("map").append(el("iframe", {
    src: company.mapEmbedUrl, title: `Map: ${company.brandName} office location`,
    loading: "lazy", referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: true,
  }));
}

/* ---- Start -------------------------------------------------------------- */
initForm();
renderPeople();
renderDetails();
renderMap();
