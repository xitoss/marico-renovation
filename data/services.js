/* ==========================================================================
   SERVICES — pillars → categories → services.
   Used by: services page (cards + filter), landing page ("What we do"),
   contact form (project type dropdown), footer (pillar links).

   HOW TO EDIT
   - Pillars are listed largest work first. Keep it that way.
   - `id` values are used in links (services.html#commercial) and in ads:
     don't change an id once the site is live.
   - `featured: true` pillars (max 3) are shown as large cards on the landing page.
   - `image` is optional. "" = branded placeholder. One photo per CATEGORY,
     saved as assets/media/services/<category-id>.webp (4:3, ~1600 px, < 200 KB).
     Pillar images (landing page cards) can reuse a category photo.
   - `whatsappText` is the message pre-filled when a visitor taps the
     WhatsApp button on that category.
   ========================================================================== */

export const pillars = [
  /* ---------------------------------------------------------------- 1 --- */
  {
    id: "commercial",
    title: "Commercial & Corporate",
    filterLabel: "Commercial",
    summary: "Office, retail and F&B fit-outs delivered on schedule, with minimal disruption to your business.",
    featured: true,
    icon: "building-2",
    image: "",
    categories: [
      {
        id: "commercial-fit-out",
        title: "Commercial Fit-Out",
        icon: "store",
        image: "",
        services: [
          "Office & commercial renovation",
          "Shop lot / retail fit-out",
          "Restaurant & F&B fit-out",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a proposal for a commercial fit-out project.",
      },
      {
        id: "commercial-interior-design",
        title: "Commercial Interior Design",
        icon: "pencil-ruler",
        image: "",
        services: [
          "Space planning & layout",
          "3D rendering & visualisation",
          "Design & build packages",
          "Commercial interior design",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like to discuss interior design / design & build for a commercial space.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 2 --- */
  {
    id: "construction",
    title: "Construction & Building",
    filterLabel: "Construction",
    summary: "New builds, extensions and structural works, from permit to handover.",
    featured: true,
    icon: "brick-wall",
    image: "",
    categories: [
      {
        id: "construction",
        title: "Construction",
        icon: "brick-wall",
        image: "",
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
        whatsappText: "Hi Best 1 Malaysia, I'd like a proposal for a construction / extension project.",
      },
      {
        id: "roofing-waterproofing",
        title: "Roofing & Waterproofing",
        icon: "umbrella",
        image: "",
        services: [
          "Roof replacement (tiles, metal deck)",
          "Roof leak repair",
          "Rooftop / bathroom waterproofing",
          "Wall seepage treatment",
          "Gutter installation & repair",
          "Ceiling stain & water damage repair",
          "Skylight installation",
        ],
        whatsappText: "Hi Best 1 Malaysia, I need help with roofing / waterproofing.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 3 --- */
  {
    id: "residential",
    title: "Residential Renovation",
    filterLabel: "Residential",
    summary: "Whole-house renovation and bespoke carpentry for landed homes and condominiums.",
    featured: true,
    icon: "house",
    image: "",
    categories: [
      {
        id: "renovation",
        title: "Renovation",
        icon: "house",
        image: "",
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
        whatsappText: "Hi Best 1 Malaysia, I'd like a proposal for a home renovation.",
      },
      {
        id: "carpentry-built-ins",
        title: "Carpentry & Built-ins",
        icon: "sofa",
        image: "",
        services: [
          "Kitchen cabinets",
          "Wardrobes & walk-in closets",
          "TV cabinets & feature walls",
          "Shoe cabinets & storage",
          "Study tables & built-in desks",
          "Door installation & replacement",
          "Custom furniture",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for carpentry / built-in furniture.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 4 --- */
  {
    id: "mep",
    title: "Building Services (M&E)",
    filterLabel: "M&E",
    summary: "Electrical, plumbing, air-conditioning and security systems, installed and certified.",
    featured: false,
    icon: "plug-zap",
    image: "",
    categories: [
      {
        id: "electrical",
        title: "Electrical",
        icon: "zap",
        image: "",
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
        whatsappText: "Hi Best 1 Malaysia, I need electrical works done.",
      },
      {
        id: "plumbing",
        title: "Plumbing",
        icon: "droplets",
        image: "",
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
        whatsappText: "Hi Best 1 Malaysia, I need plumbing works done.",
      },
      {
        id: "air-conditioning",
        title: "Air-Conditioning",
        icon: "air-vent",
        image: "",
        services: [
          "Aircon installation",
          "Piping & trunking works",
          "General & chemical servicing",
          "Aircon repair & gas top-up",
          "Aircon relocation / dismantling",
        ],
        whatsappText: "Hi Best 1 Malaysia, I need air-conditioning installation / servicing.",
      },
      {
        id: "security-smart-home",
        title: "Security & Smart Home",
        icon: "cctv",
        image: "",
        services: [
          "CCTV installation",
          "Alarm systems",
          "Digital door locks",
          "Smart home setup",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for CCTV / security / smart home.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 5 --- */
  {
    id: "finishes",
    title: "Finishes & Specialist Works",
    filterLabel: "Finishes",
    summary: "Painting, flooring, ceilings, glass, metal and landscape works finished to a high standard.",
    featured: false,
    icon: "paint-roller",
    image: "",
    categories: [
      {
        id: "painting",
        title: "Painting",
        icon: "paint-roller",
        image: "",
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
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for painting works.",
      },
      {
        id: "flooring-tiling",
        title: "Flooring & Tiling",
        icon: "layout-grid",
        image: "",
        services: [
          "Floor tiling (ceramic, porcelain)",
          "Wall tiling",
          "Vinyl / SPC flooring",
          "Laminate & timber flooring",
          "Epoxy flooring",
          "Marble polishing & restoration",
          "Tile re-grouting & hollow tile repair",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for flooring / tiling.",
      },
      {
        id: "ceiling-partition",
        title: "Ceiling & Partition",
        icon: "lamp-ceiling",
        image: "",
        services: [
          "Plaster ceiling",
          "Cornice & L-box design",
          "Drywall / gypsum partitions",
          "Ceiling repair",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for ceiling / partition works.",
      },
      {
        id: "glass-aluminium",
        title: "Glass & Aluminium",
        icon: "app-window",
        image: "",
        services: [
          "Aluminium windows & sliding doors",
          "Glass partitions",
          "Shower screens",
          "Mirrors & glass panels",
          "Window replacement",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for glass / aluminium works.",
      },
      {
        id: "metal-works",
        title: "Metal Works",
        icon: "fence",
        image: "",
        services: [
          "Main gates & autogates",
          "Window & door grilles",
          "Staircase & balcony railings",
          "Awnings",
          "Stainless steel works",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for metal works (gates, grilles, railings).",
      },
      {
        id: "landscaping",
        title: "Landscaping",
        icon: "trees",
        image: "",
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
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for landscaping works.",
      },
    ],
  },

  /* ---------------------------------------------------------------- 6 --- */
  {
    id: "maintenance",
    title: "Maintenance & Aftercare",
    filterLabel: "Maintenance",
    summary: "Maintenance contracts, repairs and post-renovation cleaning to keep your property at its best.",
    featured: false,
    icon: "wrench",
    image: "",
    categories: [
      {
        id: "maintenance",
        title: "Maintenance",
        icon: "wrench",
        image: "",
        services: [
          "Annual maintenance contracts",
          "Small repairs & fixes",
          "Lock & door repair",
          "Curtain & blind installation",
          "Furniture assembly",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like to ask about maintenance / repairs.",
      },
      {
        id: "cleaning",
        title: "Cleaning",
        icon: "sparkles",
        image: "",
        services: [
          "Post-renovation cleaning",
          "Move-in / move-out cleaning",
          "Debris & waste disposal",
        ],
        whatsappText: "Hi Best 1 Malaysia, I'd like a quote for cleaning services.",
      },
    ],
  },
];
