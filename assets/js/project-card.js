/* ==========================================================================
   Project card + photo placeholder — shared by the landing page
   (featured projects) and the Partner Projects page.
   ========================================================================== */

import { el, icon, url, has } from "./utils.js";
import { deliveredBy } from "./projects.js";

/** Navy panel with the B1 mark, used wherever a photo is missing. */
export function placeholder(label) {
  return el("div", { class: "media-placeholder" },
    el("img", { src: url("assets/media/brand/logo-mark-white.svg"), alt: "", width: 120, height: 113 }),
    el("span", { text: label ? `${label} project` : "Photos coming soon" }),
  );
}

/**
 * One project card. `href` defaults to the in-page detail link (#id);
 * the landing page passes projects.html#id instead.
 */
export function projectCard(p, href = `#${p.id}`) {
  const meta = [p.location, p.year, p.size].filter(has).join(" · ");
  return el("li", {},
    el("a", { class: "card project-card", href, "data-category": p.category },
      el("div", { class: "card__media" },
        has(p.image)
          ? el("img", { src: url(p.image), alt: p.name, loading: "lazy", decoding: "async", width: 800, height: 600 })
          : placeholder(p.category)),
      el("div", { class: "card__body" },
        has(p.category) && el("span", { class: "tag", text: p.category }),
        el("h3", { text: p.name }),
        meta && el("p", { class: "card__meta", text: meta }),
        has(p.short_desc) && el("p", { class: "desc", text: p.short_desc }),
        el("p", { class: "project-card__partner", text: deliveredBy(p) }),
        el("span", { class: "link-arrow" }, "View project", icon("arrow-right")),
      ),
    ),
  );
}
