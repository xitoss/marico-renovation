/* ==========================================================================
   Shared layout shell — runs on every page.
   Fills these placeholders from /data (see template.html):
     <header id="site-header"></header>
     <section data-cta-band></section>          (optional)
     <footer id="site-footer"></footer>
   …and adds the floating WhatsApp button, scroll reveal and header state.

   Page options on <body>:
     data-header="solid"   header is navy from the start (pages without a dark hero)
   ========================================================================== */

import { company, site, about } from "../../data/company_data.js";
import { pillars } from "../../data/services.js";
import { el, icon, url, has, whatsappLink, telLink, mailLink, addressLines, initReveal } from "./utils.js";
import { hasProjects, isProjectsLink } from "./projects.js";
import "./seo.js";                       // structured data
import "./tracking.js";                  // Google Ads, GA4, Meta Pixel + conversions

const LOGO_COLOR = "assets/media/brand/logo-horizontal.svg";             // header (white bar)
const LOGO_WHITE = "assets/media/brand/logo-horizontal-mono-white.svg";  // footer (navy)

/* ---- Which nav link is the current page? -------------------------------- */
function currentPage() {
  const file = location.pathname.split("/").pop() || "index.html";
  return file.endsWith(".html") ? file : `${file}.html`;
}
const CURRENT = currentPage();
const isCurrent = (href) => href.split("#")[0] === CURRENT;

/* Menu links. "Projects" only appears once a real project exists (see projects.js). */
const NAV = site.nav.filter((item) => hasProjects || !isProjectsLink(item.href));

/* ==========================================================================
   Header + mobile menu
   ========================================================================== */
function renderHeader(host) {
  const menuId = "mobile-menu";

  const navLinks = (cls) => el("ul", { class: cls, role: "list" },
    NAV.map((item) => el("li", {},
      el("a", { href: url(item.href), "aria-current": isCurrent(item.href) ? "page" : null, text: item.label }))));

  const toggle = el("button", {
    type: "button", class: "nav-toggle", "aria-expanded": "false", "aria-controls": menuId,
  }, el("span", { class: "visually-hidden", text: "Open menu" }), icon("menu"), icon("x"));

  const wa = whatsappLink();
  const tel = telLink();
  const mobileMenu = el("div", { class: "mobile-menu", id: menuId, hidden: true },
    el("nav", { "aria-label": "Main" }, navLinks("mobile-menu__links")),
    el("a", { class: "btn btn--primary btn--block", href: url(site.primaryCta.href), text: site.primaryCta.label }),
    el("div", { class: "mobile-menu__contact" },
      tel && el("a", { href: tel }, icon("phone"), company.phone),
      wa && el("a", { href: wa, target: "_blank", rel: "noopener" }, icon("whatsapp"), "WhatsApp us"),
    ),
  );

  host.className = "site-header";
  host.replaceChildren(
    el("div", { class: "container site-header__inner" },
      el("a", { class: "site-header__logo", href: url("index.html"), "aria-label": `${company.brandName} home` },
        el("img", { src: url(LOGO_COLOR), alt: company.brandName, width: 152, height: 60 })),
      el("nav", { class: "site-nav", "aria-label": "Main" }, navLinks("site-nav__links")),
      el("a", { class: "btn btn--primary site-header__cta", href: url(site.primaryCta.href), text: site.primaryCta.label }),
      toggle,
    ),
    mobileMenu,
  );

  /* Open / close */
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".visually-hidden").textContent = open ? "Close menu" : "Open menu";
    mobileMenu.hidden = !open;
    host.classList.toggle("is-menu-open", open);
    document.body.classList.toggle("menu-open", open);
    updateSolid();
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  mobileMenu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileMenu.hidden) { setOpen(false); toggle.focus(); }
  });
  // Close if the window grows to desktop width while open
  matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });

  /* Transparent over the hero, solid navy after scrolling */
  const alwaysSolid = document.body.dataset.header === "solid";
  function updateSolid() {
    host.classList.toggle("is-solid", alwaysSolid || window.scrollY > 16 || host.classList.contains("is-menu-open"));
  }
  window.addEventListener("scroll", updateSolid, { passive: true });
  updateSolid();
}

/* ==========================================================================
   Call-to-action band (optional, before the footer)
   <section data-cta-band data-title="…" data-text="…"></section>
   ========================================================================== */
function renderCtaBand(host) {
  const title = host.dataset.title || "Planning a project? Talk to us first. It's free.";
  const text = host.dataset.text || "Tell us about your project and we'll match you with the right CIDB-registered partner contractors.";
  const wa = whatsappLink();
  host.className = "section section--dark cta-band";
  host.setAttribute("aria-label", "Get a free consultation");
  host.replaceChildren(
    el("div", { class: "container cta-band__inner" },
      el("div", {},
        el("h2", { text: title }),
        el("p", { class: "lead", text })),
      el("div", { class: "cta-band__actions" },
        el("a", { class: "btn btn--primary", href: url(site.primaryCta.href), text: site.primaryCta.label }),
        wa && el("a", { class: "link-arrow", href: wa, target: "_blank", rel: "noopener" }, "Or WhatsApp us", icon("arrow-right"))),
    ),
  );
}

/* ==========================================================================
   Footer
   ========================================================================== */
const SOCIAL_LABELS = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", tiktok: "TikTok", youtube: "YouTube" };

/* "Operated by Marico Business Services": logo + the brand's legal position */
function operatorBlock() {
  const op = about?.operator || {};
  if (!has(company.operatorNote) && !has(op.name)) return null;
  const logo = has(op.logo) && el("img", { src: url(op.logo), alt: `${op.name} logo`, width: 35, height: 60, loading: "lazy" });
  return el("div", { class: "site-footer__operator" },
    logo && (has(op.url)
      ? el("a", { class: "site-footer__operator-logo", href: op.url, target: "_blank", rel: "noopener", "aria-label": `${op.name} website (opens in a new tab)` }, logo)
      : el("span", { class: "site-footer__operator-logo" }, logo)),
    el("div", {},
      has(op.name) && el("p", { class: "site-footer__operator-name" },
        el("span", { text: "Operated by " }),
        has(op.url) ? el("a", { href: op.url, target: "_blank", rel: "noopener", text: op.name }) : op.name),
      has(company.operatorNote) && el("p", { class: "site-footer__operator-note", text: company.operatorNote })));
}

function renderFooter(host) {
  const tel = telLink();
  const mail = mailLink();
  const wa = whatsappLink();
  const address = addressLines();
  const socials = Object.entries(company.social || {}).filter(([, href]) => has(href));
  const year = new Date().getFullYear();
  const legal = [company.legalName, has(company.regNo) ? `SSM ${company.regNo}` : ""].filter(has).join(" · ");

  const col = (title, ...content) => el("div", { class: "site-footer__col" }, el("h2", { class: "site-footer__title", text: title }), ...content);

  host.className = "site-footer";
  host.replaceChildren(
    el("div", { class: "container" },
      el("div", { class: "site-footer__grid" },
        el("div", { class: "site-footer__brand" },
          el("a", { href: url("index.html"), "aria-label": `${company.brandName} home` },
            el("img", { src: url(LOGO_WHITE), alt: company.brandName, width: 180, height: 70, loading: "lazy" })),
          has(company.description) && el("p", { text: company.description }),
          socials.length > 0 && el("ul", { class: "site-footer__social", role: "list" },
            socials.map(([name, href]) => el("li", {},
              el("a", { href, target: "_blank", rel: "noopener", "aria-label": SOCIAL_LABELS[name] || name }, icon(name))))),
        ),
        col("Company",
          el("ul", { role: "list" }, NAV.map((item) => el("li", {}, el("a", { href: url(item.href), text: item.label }))))),
        col("Services",
          el("ul", { role: "list" }, pillars.map((p) => el("li", {}, el("a", { href: url(`services.html#${p.id}`), text: p.title }))))),
        col("Contact",
          el("ul", { role: "list", class: "site-footer__contact" },
            tel && el("li", {}, icon("phone"), el("a", { href: tel, text: company.phone })),
            wa && el("li", {}, icon("whatsapp"), el("a", { href: wa, target: "_blank", rel: "noopener", text: "WhatsApp us" })),
            mail && el("li", {}, icon("mail"), el("a", { href: mail, text: company.email })),
            address.length > 0 && el("li", {}, icon("map-pin"), el("address", {}, address.map((line, i) => [i ? el("br") : null, line]))),
            has(company.hours) && el("li", {}, icon("clock"), el("span", {},
              company.hours.map((h, i) => [i ? el("br") : null, `${h.days}: ${h.time}`]))),
          )),
      ),
      operatorBlock(),
      el("div", { class: "site-footer__bottom" },
        el("p", { text: `© ${year} ${legal}` }),
        (site.legalLinks || []).length > 0 && el("ul", { class: "site-footer__legal", role: "list" },
          site.legalLinks.map((l) => el("li", {},
            el("a", { href: url(l.href), "aria-current": isCurrent(l.href) ? "page" : null, text: l.label })))),
      ),
    ),
  );
}

/* ==========================================================================
   Floating WhatsApp button
   ========================================================================== */
function renderWhatsAppFloat() {
  const href = whatsappLink();
  if (!href) return;
  document.body.append(
    el("a", { class: "wa-float", href, target: "_blank", rel: "noopener", "aria-label": "Chat with us on WhatsApp" },
      icon("whatsapp"),
      el("span", { class: "wa-float__label", "aria-hidden": "true", text: "WhatsApp us" })));
}

/* ---- Start -------------------------------------------------------------- */
if (!hasProjects) document.querySelectorAll("[data-needs-projects]").forEach((n) => n.remove());
const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
if (header) renderHeader(header);
document.querySelectorAll("[data-cta-band]").forEach(renderCtaBand);
if (footer) renderFooter(footer);
renderWhatsAppFloat();
initReveal(document);
