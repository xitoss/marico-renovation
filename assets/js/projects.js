/* ==========================================================================
   Which projects are real? One rule, used by every page.

   A project is shown only if it is published, has an id and a name, has
   written permission (permission_confirmed: true) and is NOT a demo
   (is_demo: true). These are projects by our PARTNER contractors. While no real project exists, the whole
   site hides everything about projects: the "Projects" nav and footer
   links, the Featured projects section, the hero's "View Our Projects"
   button and the projects page itself (it sends visitors to the home page).

   Static HTML that should disappear too: add  data-needs-projects  to it.

   PREVIEW: add ?demo to any URL (e.g. projects.html?demo) to see the demo
   projects as if they were real. For checking the layout only.
   ========================================================================== */

import { projects } from "../../data/project_data.js";
import { company } from "../../data/company_data.js";
import { has } from "./utils.js";

const showDemo = new URLSearchParams(location.search).has("demo");

export const liveProjects = projects.filter((p) =>
  p && p.published !== false && p.permission_confirmed === true &&
  (p.is_demo !== true || showDemo) && has(p.id) && has(p.name));

/** Partner name for the facts list, or a neutral label if they prefer not to be named. */
export const contractorName = (p) => (has(p?.contractor) ? p.contractor : "Partner contractor");

/** Required on every card and detail view (repositioning rule):
    "Delivered by: ABC Sdn. Bhd., a Best 1 Malaysia partner contractor." */
export const deliveredBy = (p) => has(p?.contractor)
  ? `Delivered by: ${p.contractor}, a ${company.brandName} partner contractor.`
  : `Delivered by a ${company.brandName} partner contractor.`;

export const hasProjects = liveProjects.length > 0;

/** True for links to the projects page: "projects.html", "/projects.html#id", … */
export const isProjectsLink = (href = "") => /(^|\/)projects\.html(#.*)?$/.test(href);
