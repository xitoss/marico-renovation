/* ==========================================================================
   SERVICES — pillars → categories → services.
   Used by: services page (cards + filter), landing page ("What we do"),
   contact form (project type dropdown), footer (pillar links).

   HOW TO EDIT
   - Pillars are listed largest work first. Keep it that way (landing page &
     footer use this order). The Services page shows the featured pillars
     first (in this order), then sorts the rest: most categories, then most services.
   - `id` values are used in links (services.html#commercial) and in ads:
     don't change an id once the site is live.
   - `featured: true` pillars (max 3) are shown as large cards on the landing page.
   - `image` is optional. "" = branded placeholder. One photo per CATEGORY,
     saved as assets/media/services/<category-id>.webp (4:3, ~1600 px, < 200 KB).
     Pillar images (landing page cards) can reuse a category photo.
   - `whatsappText` is the message pre-filled when a visitor taps the
     WhatsApp button on that category.
   - `deliveredBy: "Marico"` marks the ONLY kind of work Marico does itself
     (cleaning, MSIC 81210). Its button asks for a quote, not a consultation.
     Everything else is done by independent, CIDB-registered partner contractors.

   PHOTO CREDITS (Unsplash License: free to use, credit not required, kept here
   for our records). Stock photos illustrate the type of work only: never
   present them as projects by us or by a partner.
     commercial-fit-out           Nastuh Abootalebi — https://unsplash.com/photos/photo-of-dining-table-and-chairs-inside-room-eHD8Y1Znfpk
     commercial-interior-design   Thịnh Lưu — https://unsplash.com/photos/architectural-drawing-of-a-modern-office-interior-layout-S3cF3QeZ7Zs
     construction                 Alexey Romanov — https://unsplash.com/photos/brown-concrete-building-during-daytime-GpZNEqQ9Ixg
     roofing-waterproofing        Verstappen Photography — https://unsplash.com/photos/brown-roof-across-blue-sky-oWxYqUeTYhY
     renovation                   Stefan Lehner — https://unsplash.com/photos/room-renovation-with-metal-support-poles-biRt6RXejuk
     carpentry-built-ins          Clay Banks — https://unsplash.com/photos/modern-kitchen-with-wooden-cabinets-and-stainless-steel-appliances-htmZWzApbJE
     electrical                   mostafa mahmoudi — https://unsplash.com/photos/a-bunch-of-wires-are-plugged-into-a-switch-box-47jO5Y8nsYo
     plumbing                     Samuel  Sianipar — https://unsplash.com/photos/grayscale-photography-of-metal-pipes-scUBcasSvbE
     air-conditioning             Everett Pachmann — https://unsplash.com/photos/a-white-air-conditioner-sitting-on-top-of-a-brick-wall-JsPkVrHMQoo
     security-smart-home          Scott Webb — https://unsplash.com/photos/two-bullet-surveillance-cameras-attached-on-wall-yekGLpc3vro
     painting                     Andrew Itaga — https://unsplash.com/photos/a-person-using-a-paint-roller-to-paint-a-wall-rMVjOX8nm2U
     flooring-tiling              burin rujjanapan — https://unsplash.com/photos/a-hammer-sitting-on-top-of-a-pile-of-tile-VVEAyeiavdw
     ceiling-partition            SJ 📸 — https://unsplash.com/photos/white-ceiling-with-light-fixture-M8LiVogRPAE
     glass-aluminium              Caroline Badran — https://unsplash.com/photos/modern-dining-room-with-chairs-around-a-table-LCzQE5dOGrk
     metal-works                  Waldemar Brandt — https://unsplash.com/photos/black-metal-gate-near-green-trees-during-daytime-6vVEd4LOxl0
     landscaping                  Look Up Look Down Photography — https://unsplash.com/photos/a-white-house-with-a-green-lawn-and-stairs--o7ASOHDV9E
     maintenance                  Elena Rouame — https://unsplash.com/photos/red-and-silver-hand-tool-9JU2CKqtw0M
     cleaning                     Toon Lambrechts — https://unsplash.com/photos/person-mopping-clinical-hallway-floor-0FTI9ceTUOc

   WORDING (legal): we are a consultancy & referral service, not a contractor.
   Never write "we build / renovate / install / repair" or "we manage the work".
   Write "our partner contractors …" / "find the right contractor for …".
   ========================================================================== */

export const pillars = [
  /* ---------------------------------------------------------------- 1 --- */
  {
    id: "commercial",
    title: "Commercial & Corporate",
    filterLabel: "Commercial",
    summary: "Office, retail and F&B fit-outs by partner contractors who know how to work around a running business.",
    featured: true,
    icon: "building-2",
    image: "assets/media/services/commercial-fit-out.webp",
    categories: [
      {
        id: "commercial-fit-out",
        title: "Commercial Fit-Out",
        icon: "store",
        image: "assets/media/services/commercial-fit-out.webp",
        services: [
          "Office & commercial renovation",
          "Shop lot / retail fit-out",
          "Restaurant & F&B fit-out",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about a commercial fit-out.",
      },
      {
        id: "commercial-interior-design",
        title: "Commercial Interior Design",
        icon: "pencil-ruler",
        image: "assets/media/services/commercial-interior-design.webp",
        services: [
          "Space planning & layout",
          "3D rendering & visualisation",
          "Design & build packages",
          "Commercial interior design",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about interior design / design & build for a commercial space.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 2 --- */
  {
    id: "construction",
    title: "Construction & Building",
    filterLabel: "Construction",
    summary: "New builds, extensions and structural works by CIDB-registered partner contractors, from permit assistance to handover.",
    featured: true,
    icon: "brick-wall",
    image: "assets/media/services/construction.webp",
    categories: [
      {
        id: "construction",
        title: "Construction",
        icon: "brick-wall",
        image: "assets/media/services/construction.webp",
        services: [
          "New bungalow / house build",
          "House extension (kitchen, rear, side)",
          "Additional floor / storey",
          "Porch & car porch",
          "Brickwork & wall building",
          "Demolition & hacking",
          "Concrete works & slab casting",
          "Fencing & boundary walls",
          "Drainage & earthworks",
          "Building plan & permit assistance",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about a construction / extension project.",
      },
      {
        id: "roofing-waterproofing",
        title: "Roofing & Waterproofing",
        icon: "umbrella",
        image: "assets/media/services/roofing-waterproofing.webp",
        services: [
          "Roof replacement (tiles, metal deck)",
          "Roof leak repair",
          "Rooftop / bathroom waterproofing",
          "Wall seepage treatment",
          "Gutter installation & repair",
          "Ceiling stain & water damage repair",
          "Skylight installation",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about roofing / waterproofing.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 3 --- */
  {
    id: "residential",
    title: "Residential Renovation",
    filterLabel: "Residential",
    summary: "Find the right contractor for whole-house renovation and bespoke carpentry, for landed homes and condominiums.",
    featured: true,
    icon: "house",
    image: "assets/media/services/carpentry-built-ins.webp",
    categories: [
      {
        id: "renovation",
        title: "Renovation",
        icon: "house",
        image: "assets/media/services/renovation.webp",
        services: [
          "Whole-house renovation",
          "Landed house renovation",
          "Condo / apartment renovation",
          "Kitchen renovation",
          "Bathroom / toilet renovation",
          "Bedroom & living room makeover",
          "Old house restoration",
          "Rental unit refresh (for landlords)",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about a home renovation.",
      },
      {
        id: "carpentry-built-ins",
        title: "Carpentry & Built-ins",
        icon: "sofa",
        image: "assets/media/services/carpentry-built-ins.webp",
        services: [
          "Kitchen cabinets",
          "Wardrobes & walk-in closets",
          "TV cabinets & feature walls",
          "Shoe cabinets & storage",
          "Study tables & built-in desks",
          "Door installation & replacement",
          "Custom furniture",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about carpentry / built-in furniture.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 4 --- */
  {
    id: "mep",
    title: "Building Services (M&E)",
    filterLabel: "M&E",
    summary: "Electrical, plumbing, air-conditioning and security works by partner contractors with the right licences for the job.",
    featured: false,
    icon: "plug-zap",
    image: "",
    categories: [
      {
        id: "electrical",
        title: "Electrical",
        icon: "zap",
        image: "assets/media/services/electrical.webp",
        services: [
          "Full house rewiring",
          "New wiring & power points",
          "Lighting installation",
          "DB box upgrade",
          "Three-phase upgrade",
          "Trip & short-circuit troubleshooting",
          "Ceiling fan installation",
          "Water heater installation",
          "EV charger installation",
          "Solar panel installation",
          "Electrical safety inspection",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about electrical works.",
      },
      {
        id: "plumbing",
        title: "Plumbing",
        icon: "droplets",
        image: "assets/media/services/plumbing.webp",
        services: [
          "Pipe replacement",
          "Leak detection & repair",
          "Water tank installation & cleaning",
          "Water pump installation & repair",
          "Water heater / shower piping",
          "Water filter installation",
          "Sink, basin & tap installation",
          "Toilet bowl installation",
          "Clogged drain & toilet unclogging",
          "Sewerage & manhole repair",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about plumbing works.",
      },
      {
        id: "air-conditioning",
        title: "Air-Conditioning",
        icon: "air-vent",
        image: "assets/media/services/air-conditioning.webp",
        services: [
          "Aircon installation",
          "Piping & trunking works",
          "General & chemical servicing",
          "Aircon repair & gas top-up",
          "Aircon relocation / dismantling",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about air-conditioning installation / servicing.",
      },
      {
        id: "security-smart-home",
        title: "Security & Smart Home",
        icon: "cctv",
        image: "assets/media/services/security-smart-home.webp",
        services: [
          "CCTV installation",
          "Alarm systems",
          "Digital door locks",
          "Smart home setup",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about CCTV / security / smart home.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 5 --- */
  {
    id: "finishes",
    title: "Finishes & Specialist Works",
    filterLabel: "Finishes",
    summary: "Painting, flooring, ceilings, glass, metal and landscape works by specialist partner contractors.",
    featured: false,
    icon: "paint-roller",
    image: "",
    categories: [
      {
        id: "painting",
        title: "Painting",
        icon: "paint-roller",
        image: "assets/media/services/painting.webp",
        services: [
          "Interior painting",
          "Exterior painting",
          "Condo & landed house repaint",
          "Commercial / office painting",
          "Feature walls & texture painting",
          "Wallpaper installation",
          "Waterproof / anti-fungus coating",
          "Wall crack repair & skim coat",
          "Wood & door varnishing",
          "Metal gate & grille painting",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about painting works.",
      },
      {
        id: "flooring-tiling",
        title: "Flooring & Tiling",
        icon: "layout-grid",
        image: "assets/media/services/flooring-tiling.webp",
        services: [
          "Floor tiling (ceramic, porcelain)",
          "Wall tiling",
          "Vinyl / SPC flooring",
          "Laminate & timber flooring",
          "Epoxy flooring",
          "Marble polishing & restoration",
          "Tile re-grouting & hollow tile repair",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about flooring / tiling.",
      },
      {
        id: "ceiling-partition",
        title: "Ceiling & Partition",
        icon: "lamp-ceiling",
        image: "assets/media/services/ceiling-partition.webp",
        services: [
          "Plaster ceiling",
          "Cornice & L-box design",
          "Drywall / gypsum partitions",
          "Ceiling repair",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about ceiling / partition works.",
      },
      {
        id: "glass-aluminium",
        title: "Glass & Aluminium",
        icon: "app-window",
        image: "assets/media/services/glass-aluminium.webp",
        services: [
          "Aluminium windows & sliding doors",
          "Glass partitions",
          "Shower screens",
          "Mirrors & glass panels",
          "Window replacement",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about glass / aluminium works.",
      },
      {
        id: "metal-works",
        title: "Metal Works",
        icon: "fence",
        image: "assets/media/services/metal-works.webp",
        services: [
          "Main gates & autogates",
          "Window & door grilles",
          "Staircase & balcony railings",
          "Awnings",
          "Stainless steel works",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about metal works (gates, grilles, railings).",
      },
      {
        id: "landscaping",
        title: "Landscaping",
        icon: "trees",
        image: "assets/media/services/landscaping.webp",
        services: [
          "Garden design & landscaping",
          "Hardscape (pathways, paving, decking)",
          "Lawn / turf installation",
          "Pond & water features",
          "Outdoor lighting",
          "Vertical / green walls",
          "Tree trimming & cutting",
          "Garden maintenance",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about landscaping works.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 6 --- */
  {
    id: "maintenance",
    title: "Maintenance & Aftercare",
    filterLabel: "Maintenance",
    summary: "Repairs and maintenance through our partner network, plus post-renovation cleaning.",
    featured: false,
    icon: "wrench",
    image: "",
    categories: [
      {
        id: "maintenance",
        title: "Maintenance",
        icon: "wrench",
        image: "assets/media/services/maintenance.webp",
        services: [
          "Annual maintenance contracts",
          "Small repairs & fixes",
          "Lock & door repair",
          "Curtain & blind installation",
          "Furniture assembly",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a free consultation about maintenance / repairs.",
      },
      {
        id: "cleaning",
        title: "Cleaning",
        icon: "sparkles",
        image: "assets/media/services/cleaning.webp",
        deliveredBy: "Marico",           // done by Marico itself (MSIC 81210), incl. debris disposal
        services: [
          "Post-renovation cleaning",
          "Move-in / move-out cleaning",
          "Debris & waste disposal",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for post-renovation cleaning.",
      },
    ],
  },
];
