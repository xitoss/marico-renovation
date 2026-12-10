/* ==========================================================================
   Partner Projects page — builds the grid, filter and detail view from
   data/project_data.js. Nothing about individual projects is written in HTML.
   ========================================================================== */

import { projectCategories } from "../../data/project_data.js";
import { el, icon, url, has, asList } from "./utils.js";
import { liveProjects, contractorName, deliveredBy } from "./projects.js";
import { placeholder, projectCard as card } from "./project-card.js";

/* ---- Data --------------------------------------------------------------- */
const visible = liveProjects;   // real, published projects only (see projects.js)
const byId = new Map(visible.map((p) => [p.id, p]));

/* ---- Grid --------------------------------------------------------------- */
const grid = document.getElementById("projects-grid");
const filterBar = document.getElementById("projects-filter");
const countEl = document.getElementById("projects-count");

function renderGrid(category = "All") {
  const list = category === "All" ? visible : visible.filter((p) => p.category === category);
  grid.replaceChildren(...list.map((p) => card(p)));
  countEl.textContent = `${list.length} ${list.length === 1 ? "project" : "projects"}`;
}

function renderFilter() {
  const used = projectCategories.filter((c) => visible.some((p) => p.category === c));
  // Categories typed in the data but missing from projectCategories still get a button.
  visible.forEach((p) => { if (has(p.category) && !used.includes(p.category)) used.push(p.category); });
  if (used.length < 2) { filterBar.hidden = true; return; }

  const buttons = ["All", ...used].map((c) =>
    el("button", { type: "button", class: "filter__btn", "aria-pressed": String(c === "All"), text: c, "data-category": c }));
  filterBar.replaceChildren(...buttons);
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter__btn");
    if (!btn) return;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    renderGrid(btn.dataset.category);
  });
}

/* ---- Detail view -------------------------------------------------------- */
const dialog = document.getElementById("project-dialog");
const dialogContent = document.getElementById("project-dialog-content");
let lastFocus = null;

function gallery(p) {
  const photos = [
    ...(has(p.image) ? [{ src: p.image, alt: p.name }] : []),
    ...asList(p.gallery).filter((g) => g && has(g.src)),
  ];
  if (!photos.length) return el("div", { class: "gallery" }, placeholder(p.category));

  let index = 0;
  const img = el("img", { src: photos[0].src, alt: photos[0].alt || p.name, width: 1600, height: 1000 });
  const counter = el("span", { class: "gallery__counter", "aria-live": "polite" });
  const caption = el("span", { class: "gallery__caption" });
  const stage = el("div", { class: "gallery__stage" }, img);
  const thumbs = photos.length > 1
    ? el("div", { class: "gallery__thumbs" }, photos.map((ph, i) =>
        el("button", { type: "button", "aria-label": `Show photo ${i + 1}`, onclick: () => show(i) },
          el("img", { src: ph.src, alt: "", loading: "lazy" }))))
    : null;

  function show(i) {
    index = (i + photos.length) % photos.length;
    img.src = photos[index].src;
    img.alt = photos[index].alt || p.name;
    counter.textContent = `${index + 1} / ${photos.length}`;
    caption.textContent = photos[index].alt || "";
    caption.hidden = !photos[index].alt || index === 0;
    thumbs?.querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-current", String(n === index)));
  }

  if (photos.length > 1) {
    stage.append(
      el("button", { type: "button", class: "gallery__nav gallery__nav--prev", "aria-label": "Previous photo", onclick: () => show(index - 1) }, icon("chevron-left", "")),
      el("button", { type: "button", class: "gallery__nav gallery__nav--next", "aria-label": "Next photo", onclick: () => show(index + 1) }, icon("chevron-right", "")),
      counter, caption,
    );
    // Swipe on touch screens
    let startX = null;
    stage.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
    // Arrow keys while the dialog is open
    dialog.onkeydown = (e) => {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    };
  } else {
    dialog.onkeydown = null;
  }
  show(0);
  return el("div", { class: "gallery" }, stage, thumbs);
}

function facts(p) {
  const rows = [
    ["Delivered by", contractorName(p), "hard-hat"],
    ["Client", p.client, "briefcase"],
    ["Location", p.location, "map-pin"],
    ["Completed", p.year, "calendar"],
    ["Size", p.size, "ruler"],
    ["Duration", p.duration, "timer"],
  ].filter(([, v]) => has(v));
  if (!rows.length) return null;
  return el("dl", { class: "facts" }, rows.map(([label, value, ic]) =>
    el("div", {}, icon(ic, ""), el("span", {}, el("dt", { text: label }), el("dd", { text: value })))));
}

function beforeAfter(p) {
  const pairs = asList(p.before_after).filter((x) => x && has(x.before) && has(x.after));
  if (!pairs.length) return null;
  return el("div", { class: "before-after" },
    el("h3", { text: "Before & after" }),
    pairs.map((x) => el("figure", {},
      el("div", { class: "pair" },
        el("div", {}, el("img", { src: x.before, alt: `Before: ${x.caption || p.name}`, loading: "lazy" }), el("span", { text: "Before" })),
        el("div", {}, el("img", { src: x.after, alt: `After: ${x.caption || p.name}`, loading: "lazy" }), el("span", { text: "After" })),
      ),
      has(x.caption) && el("figcaption", { text: x.caption }),
    )));
}

function openProject(id) {
  const p = byId.get(id);
  if (!p) return;
  const titleId = "project-dialog-title";
  const scope = asList(p.scope).filter(has);

  dialogContent.replaceChildren(
    el("div", { class: "dialog-scroll" },
      gallery(p),
      el("div", { class: "dialog-body" },
        el("div", { class: "story" },
          has(p.category) && el("span", { class: "eyebrow", text: p.category }),
          el("h2", { id: titleId, text: p.name }),
          el("p", { class: "story__partner", text: deliveredBy(p) }),
          asList(p.long_desc).filter(has).map((para) => el("p", { text: para })),
          scope.length > 0 && el("h3", { text: "Scope of works" }),
          scope.length > 0 && el("ul", { class: "scope", role: "list" }, scope.map((s) => el("li", { class: "tag", text: s }))),
          beforeAfter(p),
        ),
        facts(p),
      ),
      el("div", { class: "dialog-cta" },
        el("p", { text: "Planning something similar?" }),
        el("a", { class: "btn btn--primary", href: url("contact.html") }, "Get a Free Consultation"),
      ),
    ),
  );
  dialog.setAttribute("aria-labelledby", titleId);

  if (!dialog.open) {
    lastFocus = document.activeElement;
    dialog.showModal();
    document.body.classList.add("dialog-open");
  }
  dialog.querySelector(".dialog-scroll").scrollTop = 0;
  dialog.querySelector(".dialog-close").focus();
}

function closeProject() {
  if (dialog.open) dialog.close();
}

dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  dialog.onkeydown = null;
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  lastFocus?.focus?.();
});
dialog.querySelector(".dialog-close").addEventListener("click", closeProject);
// Click on the dark backdrop closes the dialog
dialog.addEventListener("click", (e) => { if (e.target === dialog) closeProject(); });

function syncWithHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id && byId.has(id)) openProject(id);
  else closeProject();
}
window.addEventListener("hashchange", syncWithHash);

/* ---- Start -------------------------------------------------------------- */
if (visible.length === 0) {
  // No real projects yet: never show an empty page.
  location.replace(url("index.html"));
} else {
  renderFilter();
  renderGrid();
  syncWithHash();
}
