/* ==========================================================================
   Landing page — fills each section from /data.
   A section with nothing to show is removed (never shown empty).
   ========================================================================== */

import { company, home, process, whyChooseUs, testimonials } from "../../data/company_data.js";
import { pillars } from "../../data/services.js";
import { projects } from "../../data/project_data.js";
import { el, icon, url, has, initReveal } from "./utils.js";
import { projectCard } from "./project-card.js";

const $ = (id) => document.getElementById(id);
const removeSection = (id) => $(id)?.remove();

/* ---- 1. Hero photo ------------------------------------------------------ */
function renderHero() {
  if (!has(home?.heroImage)) return;
  const hero = $("hero");
  hero.classList.remove("hero--no-photo");
  hero.prepend(el("div", { class: "hero__media" },
    el("img", { src: url(home.heroImage), alt: home.heroImageAlt || "", fetchpriority: "high", width: 1920, height: 1080 })));
}

/* ---- 2. Trust bar ------------------------------------------------------- */
function renderTrust() {
  const years = Number(company.yearFounded) ? new Date().getFullYear() - Number(company.yearFounded) : 0;
  const items = [
    has(company.regNo) && { label: "SSM Registered", value: company.regNo, icon: "file-text" },
    has(company.cidbGrade) && { label: "CIDB Registered", value: `Grade ${company.cidbGrade}`, icon: "badge-check" },
    years > 0 && { label: `Since ${company.yearFounded}`, value: `${years}+ years in business`, icon: "award" },
    ...(company.credentials || []).filter((c) => has(c?.value)),
  ].filter(Boolean);

  if (!items.length) return removeSection("trust");
  $("trust-list").replaceChildren(...items.map((c) =>
    el("li", { class: "trust__item" },
      icon(c.icon || "check"),
      el("span", {}, el("span", { class: "trust__label", text: c.label }), el("span", { class: "trust__value", text: c.value })))));

  const clients = (home?.clients || []).filter((c) => has(c?.logo));
  if (clients.length) {
    $("trust").querySelector(".container").append(
      el("div", { class: "trust__clients", "aria-label": "Clients we have worked with" },
        clients.map((c) => el("img", { src: url(c.logo), alt: c.name || "", height: 40, loading: "lazy" }))));
  }
}

/* ---- 3. Key numbers (count up once visible) ---------------------------- */
const fmt = new Intl.NumberFormat("en-MY");

function renderStats() {
  const stats = (company.stats || []).filter((s) => s && typeof s.value === "number" && s.value > 0);
  if (!stats.length) return removeSection("numbers");

  const values = stats.map((s) => {
    const value = el("span", { class: "stat__value", "data-target": s.value, "data-suffix": s.suffix || "" },
      `${fmt.format(s.value)}${s.suffix || ""}`);
    $("stats-list").append(el("div", { class: "stat reveal" }, value, el("span", { class: "stat__label", text: s.label })));
    return value;
  });

  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      countUp(e.target);
    });
  }, { threshold: 0.6 });
  values.forEach((v) => { v.textContent = `0${v.dataset.suffix}`; io.observe(v); });
}

function countUp(node) {
  const target = Number(node.dataset.target);
  const suffix = node.dataset.suffix;
  const duration = 1600;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    node.textContent = `${fmt.format(Math.round(target * eased))}${suffix}`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---- 4. What we do ------------------------------------------------------ */
function renderPillars() {
  const featured = pillars.filter((p) => p.featured).slice(0, 3);
  if (!featured.length) return removeSection("what-we-do");

  $("pillar-list").replaceChildren(...featured.map((p, i) =>
    el("li", { class: "reveal" },
      el("a", { class: "card card--overlay pillar-card", href: url(`services.html#${p.id}`) },
        el("div", { class: "card__media" },
          has(p.image)
            ? el("img", { src: url(p.image), alt: "", loading: "lazy", width: 800, height: 1000 })
            : el("div", { class: "media-pattern" }, icon(p.icon || "building-2"))),
        el("div", { class: "card__body" },
          el("span", { class: "num", text: String(i + 1).padStart(2, "0") }),
          el("h3", { text: p.title }),
          el("p", { class: "card__meta", text: p.summary }),
          has(p.categories) && el("p", { class: "pillar-card__cats", text: p.categories.map((c) => c.title).join("  ·  ") }),
          el("span", { class: "link-arrow" }, "Explore", icon("arrow-right")),
        )))));

  // Smaller pillars are mentioned, never featured (positioning rule)
  const others = pillars.filter((p) => !featured.includes(p));
  const text = $("more-services-text");
  if (others.length) {
    text.append("Also: ");
    others.forEach((p, i) => {
      if (i) text.append(" · ");
      text.append(el("a", { href: url(`services.html#${p.id}`), text: p.title }));
    });
  } else {
    text.remove();
  }
}

/* ---- 5. Featured projects ---------------------------------------------- */
function renderProjects() {
  const list = projects.filter((p) => p && p.published !== false && p.featured && has(p.id) && has(p.name)).slice(0, 6);
  if (!list.length) return removeSection("featured-projects");
  $("featured-list").replaceChildren(...list.map((p) => {
    const card = projectCard(p, url(`projects.html#${p.id}`));
    card.classList.add("reveal");
    return card;
  }));
}

/* ---- 6. How we work ----------------------------------------------------- */
function renderProcess() {
  if (!process?.length) return removeSection("how-we-work");
  $("process-list").replaceChildren(...process.map((s, i) =>
    el("li", { class: "process__step reveal" },
      el("span", { class: "process__marker", "aria-hidden": "true" }, icon(s.icon || "check")),
      el("span", { class: "process__num", text: `STEP ${String(i + 1).padStart(2, "0")}` }),
      el("h3", { text: s.title }),
      el("p", { text: s.text }))));
}

/* ---- 7. Why choose us --------------------------------------------------- */
function renderWhy() {
  if (!whyChooseUs?.length) return removeSection("why-us");
  $("why-list").replaceChildren(...whyChooseUs.map((w) =>
    el("div", { class: "feature reveal" },
      icon(w.icon || "check", "icon icon--lg icon-accent"),
      el("h3", { text: w.title }),
      el("p", { text: w.text }))));
}

/* ---- 8. Testimonials ---------------------------------------------------- */
function renderTestimonials() {
  const list = (testimonials || []).filter((t) => t && t.published !== false && has(t.quote));
  if (!list.length) return removeSection("testimonials");
  const known = new Set(projects.filter((p) => p.published !== false).map((p) => p.id));
  $("testimonial-list").replaceChildren(...list.slice(0, 3).map((t) =>
    el("figure", { class: "quote-card reveal" },
      el("blockquote", {}, el("p", { text: t.quote })),
      el("figcaption", {},
        has(t.name) && el("strong", { text: t.name }),
        [t.role, t.company].filter(has).join(", "),
        has(t.project) && known.has(t.project) &&
          el("a", { class: "link-arrow", href: url(`projects.html#${t.project}`) }, "View project", icon("arrow-right"))))));
}

/* ---- Start -------------------------------------------------------------- */
renderHero();
renderTrust();
renderStats();
renderPillars();
renderProjects();
renderProcess();
renderWhy();
renderTestimonials();
initReveal(document);
