/* ==========================================================================
   PARTNER PROJECTS — one object per project, shown on projects.html.

   These are projects DELIVERED BY OUR PARTNER CONTRACTORS, not by us.
   Best 1 Malaysia (Marico Business Services) is a consultancy & referral
   service. Only add a project when the contractor (and the client, if
   named or recognisable) has given WRITTEN permission to show it here.

   HOW TO ADD A PROJECT
   1. Copy the whole DEMO block below (from the opening { to the closing },)
      and paste it under it, inside the [ ].
   2. Give it a new, unique `id` (lowercase-with-dashes, no spaces),
      and set  is_demo: false  (a copy of the demo is still a demo!).
   3. Set  permission_confirmed: true  only when you have WRITTEN permission.
      Put its photos in:  assets/media/projects/<id>/
   4. Fill in the fields. Anything marked OPTIONAL can be left as "" or []
      and that part simply won't show on the page.
   5. Order matters: projects show in the same order as in this list.

   FIELDS
   id          REQUIRED  Unique, lowercase-with-dashes. Used in the link
                         (projects.html#<id>) and as the photo folder name.
   is_demo     REQUIRED  true = demo/example only, NEVER shown on the website.
                         false = a real project.
                         While there is no real project, the website hides
                         the "Projects" menu link, the projects page and the
                         landing page's Featured projects section.
                         Preview the demo anyway: open projects.html?demo
   contractor  REQUIRED  The partner contractor who did the work, e.g.
                         "ABC Builders Sdn. Bhd.", or "" to show
                         "Partner contractor" (if they prefer not to be named).
   permission_confirmed
               REQUIRED  true ONLY once you have written permission to show
                         this project (photos, details, name). false = hidden.
   published   REQUIRED  true = show on the website, false = hide (keep draft).
   featured    REQUIRED  true = also show on the landing page (pick 3–6).
   name        REQUIRED  Project title, e.g. "Corporate Office Fit-Out".
   category    REQUIRED  One of: "Commercial", "Construction", "Residential",
                         "Hospitality". Used by the filter buttons.
   location    REQUIRED  City / area, e.g. "Petaling Jaya, Selangor".
   year        REQUIRED  Year completed, e.g. 2025.
   short_desc  REQUIRED  One sentence for the project card (max ~140 chars).
   long_desc   REQUIRED  The full story for the detail view. A list of
                         paragraphs: the brief, the challenge, the result.
   client      OPTIONAL  Client name ONLY with their permission,
                         otherwise "Confidential" or "".
   size        OPTIONAL  e.g. "8,500 sq ft".
   duration    OPTIONAL  e.g. "10 weeks".
   scope       OPTIONAL  List of works done, e.g. ["M&E works", "Carpentry"].
   image       OPTIONAL  Cover photo path. Leave "" until you have one:
                         the page shows a neat placeholder instead.
   gallery     OPTIONAL  More photos. Each: { src: "path", alt: "what it shows" }.
   before_after OPTIONAL Pairs of photos. Each:
                         { before: "path", after: "path", caption: "Kitchen" }.

   PHOTOS: WebP, landscape 4:3, about 1600 px wide, under 200 KB each.
   Name them simply: cover.webp, 01.webp, 02.webp, before-01.webp, after-01.webp
   ========================================================================== */

export const projects = [
  // ---- DEMO PROJECT: copy this block for each real project ---------------
  // Keep it here as the example to copy. It is never shown on the website.
  {
    id: "demo-office-fit-out",
    is_demo: true,            // the demo only. Set to false in your copies.
    contractor: "",           // partner contractor name, or "" = "Partner contractor"
    permission_confirmed: true,   // demo only. Real projects: true ONLY with written permission
    published: true,
    featured: true,
    name: "Corporate Office Fit-Out (Demo)",
    category: "Commercial",
    location: "Kuala Lumpur",
    year: 2025,
    short_desc: "Demo project: a complete office fit-out for a regional headquarters, delivered floor by floor while staff kept working.",
    long_desc: [
      "This is a demo entry that shows how a project appears on the website. Replace this text with the real brief: who the client is (or their industry), what they needed and why.",
      "Second paragraph: the challenge. For example, a tight deadline, working around occupied floors, or coordinating M&E with the building management.",
      "Third paragraph: the result. Finished on time and on budget, what the client said, and anything measurable.",
    ],
    client: "Confidential",
    size: "8,500 sq ft",
    duration: "10 weeks",
    scope: ["Space planning", "M&E works", "Ceiling & partition", "Carpentry", "Painting"],
    image: "",                // e.g. "assets/media/projects/demo-office-fit-out/cover.webp"
    gallery: [
      // { src: "assets/media/projects/demo-office-fit-out/01.webp", alt: "Open-plan workspace" },
    ],
    before_after: [
      // { before: "assets/media/projects/demo-office-fit-out/before-01.webp",
      //   after:  "assets/media/projects/demo-office-fit-out/after-01.webp",
      //   caption: "Reception area" },
    ],
  },
  // ---- END OF DEMO --------------------------------------------------------
];

/* Filter buttons on the projects page, in this order.
   A category only appears if at least one published project uses it. */
export const projectCategories = ["Commercial", "Construction", "Residential", "Hospitality"];
