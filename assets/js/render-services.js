/* ==========================================================================
   Services page — pillars → category cards, from data/services.js.

   Filter: All · <pillar filterLabel> …  The choice is kept in the URL so a
   pillar or a single category can be linked from ads and social posts:
     services.html#commercial   → shows the Commercial pillar
     services.html#plumbing     → shows the M&E pillar and scrolls to Plumbing
   ========================================================================== */

import { pillars } from "../../data/services.js";
import { el, icon, url, has, asList, whatsappLink, initReveal } from "./utils.js";

const list = $("services-list");
const filterBar = $("services-filter");
function $(id) { return document.getElementById(id); }

const visible = pillars.filter((p) => p && has(p.id) && has(p.title) && asList(p.categories).length);

/* ---- One category card -------------------------------------------------- */
/* WhatsApp message: names the services the visitor ticked, e.g.
     Hi Best 1 Malaysia, I'd like a free consultation about Plumbing:
     - Leak detection & repair
     - Pipe replacement
   Nothing ticked → the category's own whatsappText (it names the category). */
function whatsappMessage(c, picked, byMarico) {
  if (!picked.length) return c.whatsappText || `Hi, I'd like a free consultation about ${c.title}.`;
  const intro = byMarico
    ? `Hi Best 1 Malaysia, I'd like a quote for ${c.title}:`
    : `Hi Best 1 Malaysia, I'd like a free consultation about ${c.title}:`;
  return [intro, ...picked.map((s) => `- ${s}`)].join("\n");
}

function categoryCard(c) {
  const services = asList(c.services).filter(has);
  const byMarico = has(c.deliveredBy);
  const label = byMarico ? "Ask for a quote" : "Free consultation";
  const picked = new Set();

  const count = el("span", { class: "service-card__count" });
  const cta = whatsappLink(c.whatsappText) && el("a", { class: "btn btn--whatsapp btn--block service-card__cta", target: "_blank", rel: "noopener" },
    icon("whatsapp"), label, count,
    el("span", { class: "visually-hidden", text: ` about ${c.title} on WhatsApp (opens in a new tab)` }));

  // Keep the button's message in the same order as the list
  const update = () => {
    if (!cta) return;
    const chosen = services.filter((s) => picked.has(s));
    cta.href = whatsappLink(whatsappMessage(c, chosen, byMarico));
    count.textContent = chosen.length ? ` (${chosen.length})` : "";
  };

  const items = services.map((s) =>
    el("li", {},
      el("button", {
        type: "button", class: "service-pick", "aria-pressed": "false",
        onclick: (e) => {
          const on = !picked.has(s);
          on ? picked.add(s) : picked.delete(s);
          e.currentTarget.setAttribute("aria-pressed", String(on));
          update();
        },
      }, icon("check"), s)));
  update();

  return el("li", { class: "service-card reveal", id: `service-${c.id}` },
    el("div", { class: "service-card__media" },
      has(c.image)
        ? el("img", { src: url(c.image), alt: c.title, loading: "lazy", decoding: "async", width: 800, height: 600 })
        : el("div", { class: "media-pattern" }, icon(c.icon || "wrench"))),
    el("div", { class: "service-card__body" },
      el("h3", { text: c.title }),
      services.length > 0 && el("p", { class: "service-card__hint", text: "Tap the services you need:" }),
      services.length > 0 && el("ul", { class: "service-card__list", role: "list", "aria-label": `${c.title} services` }, items),
      cta,
    ));
}

/* ---- One pillar block --------------------------------------------------- */
function pillarBlock(p, index) {
  return el("section", { class: "pillar", id: `pillar-${p.id}`, "data-pillar": p.id, "aria-labelledby": `pillar-${p.id}-title` },
    el("div", { class: "pillar__head reveal" },
      el("span", { class: "pillar__num", "aria-hidden": "true", text: String(index + 1).padStart(2, "0") }),
      el("div", {},
        el("h2", { id: `pillar-${p.id}-title`, text: p.title }),
        has(p.summary) && el("p", { class: "lead", text: p.summary }))),
    el("ul", { class: "service-grid", role: "list" }, asList(p.categories).filter((c) => c && has(c.title)).map(categoryCard)));
}

/* ---- Filter ------------------------------------------------------------- */
let buttons = [];

function show(pillarId) {
  const id = visible.some((p) => p.id === pillarId) ? pillarId : "All";
  list.querySelectorAll(".pillar").forEach((block) => { block.hidden = id !== "All" && block.dataset.pillar !== id; });
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pillar === id)));
  initReveal(list);
  return id;
}

function renderFilter() {
  if (visible.length < 2) { filterBar.closest(".services-toolbar").remove(); return; }
  buttons = [{ id: "All", label: "All" }, ...visible.map((p) => ({ id: p.id, label: p.filterLabel || p.title }))]
    .map((f) => el("button", { type: "button", class: "filter__btn", "data-pillar": f.id, "aria-pressed": "false", text: f.label }));
  filterBar.replaceChildren(...buttons);
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter__btn");
    if (!btn) return;
    const id = show(btn.dataset.pillar);
    history.replaceState(null, "", id === "All" ? location.pathname + location.search : `#${id}`);
  });
}

/* ---- URL hash: #<pillar-id> or #<category-id> --------------------------- */
function syncWithHash({ scroll }) {
  const hash = decodeURIComponent(location.hash.slice(1));
  const pillar = visible.find((p) => p.id === hash);
  const owner = pillar || visible.find((p) => asList(p.categories).some((c) => c?.id === hash));
  show(owner ? owner.id : "All");
  if (!scroll || !owner) return;
  const target = pillar ? $(`pillar-${pillar.id}`) : $(`service-${hash}`);
  // Wait a frame so the header and layout are in place before scrolling
  requestAnimationFrame(() => target?.scrollIntoView({ block: "start" }));
}

/* ---- Start -------------------------------------------------------------- */
if (!visible.length) {
  list.replaceChildren(el("p", { text: "Our services list is being updated. Please contact us to discuss your project." }));
} else {
  list.replaceChildren(...visible.map(pillarBlock));
  renderFilter();
  syncWithHash({ scroll: true });
  window.addEventListener("hashchange", () => syncWithHash({ scroll: true }));
}
