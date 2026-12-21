import cms_home from "./cms/home.json"
/** homePage singleton. Copy and order from brief v3 (10 Dec 2026). */
export const homeDefaults = {
  seo: {
    title: "Roofing, Siding & Gutters in Chicago | Alderline Exteriors",
    description:
      "Roofing, siding and gutters for homes and businesses in Chicago and nearby suburbs: shingle and flat roofs (TPO, EPDM, torch-down), siding, seamless gutters.",
  },
  hero: {
    eyebrow: "Chicago & surrounding suburbs",
    /** Brief v2: line 1 is the H1, line 2 the tagline */
    lines: ["Roofing, Siding & Gutters", "Built Right. Made to Last."],
    intro:
      "Protect your property and improve its appearance with quality roofing, siding and gutter solutions. Honest recommendations, clear estimates and dependable workmanship from start to finish.",
    image: "hero",
    secondary: { label: "How a roof replacement works", href: "/roofing#shingle-roofing" },
  },
  /** A real roof replacement, right under the hero */
  proof: {
    eyebrow: "Recent roof replacement",
    heading: "Stripped to the deck, finished in new shingles.",
    lead: "One of our own jobs, photographed from the same spot before and after.",
    projectSlug: "roof-replacement-tear-off-to-new-shingles",
  },
  services: {
    eyebrow: "Our services",
    heading: "Complete Exterior Solutions.",
    lead: "Repairs and replacements that protect, restore and improve your property.",
    /** Brief v3: three primary service cards, each linking to its page */
    cards: [
      { title: "Roofing", text: "Shingle and flat roof repair and replacement.", href: "/roofing", image: "homeRoofing" },
      { title: "Siding", text: "Siding repair and replacement.", href: "/siding", image: "homeSiding" },
      { title: "Gutters", text: "Seamless gutters and downspouts.", href: "/gutters", image: "gutterHome" },
    ],
  },
  /** Brief v3: Interior Restoration as a supporting band under the cards */
  interior: {
    heading: "Interior Restoration",
    text: "Repair ceilings, walls and finishes affected by exterior water intrusion.",
    href: "/interior-restoration",
    image: "ceilingRepair",
  },
  standard: {
    eyebrow: "Why choose Alderline",
    heading: "The Alderline Difference.",
    lead: "We believe hiring a contractor should be straightforward. From your first estimate to the final walkthrough, we focus on doing the job right and keeping you informed.",
    points: [
      {
        title: "Honest Recommendations",
        text: "We'll explain your options and recommend what makes sense for your property, whether that's a repair or a complete replacement.",
      },
      { title: "Clear Estimates", text: "Know what's included, what it costs and what to expect before work begins." },
      {
        title: "Experienced Installation Crews",
        text: "Skilled tradespeople, hands-on project supervision and attention to the details that matter.",
      },
      {
        title: "Work We Stand Behind",
        text: "Quality materials, dependable workmanship and written warranty coverage for qualifying installations.",
      },
    ],
  },
  process: {
    eyebrow: "How it works",
    heading: "Your Project. Made Simple.",
    lead: "A straightforward process from the first conversation to the finished project.",
  },
  craft: {
    eyebrow: "In the details",
    heading: "The Details Behind the Finish Make All the Difference.",
    text: "A well-built exterior is about more than what you see. Underlayment, flashing, weather barriers and drainage decide how a property holds up through Chicago winters.",
    points: [
      {
        title: "Roofing Protection",
        text: "Proper flashing, underlayment, ventilation, and roof transitions help protect the structure beneath the surface.",
      },
      {
        title: "Siding & Moisture Control",
        text: "Weather barriers and flashing behind the siding keep moisture out of the walls.",
      },
      {
        title: "Gutter & Drainage Systems",
        text: "Proper sizing, slope, and downspout placement help manage runoff and direct water away from the building.",
      },
      {
        title: "Connected Exterior Systems",
        text: "Roofing, siding and gutters meet at the roof edge. Getting those transitions right is what makes them work as one exterior.",
      },
    ],
  },
  projects: {
    eyebrow: "Featured projects",
    heading: "Our Recent Work.",
    lead: "See our roofing, siding and gutter work.",
  },
  reviews: {
    eyebrow: "Customer experiences",
    heading: "What Our Customers Say.",
    lead: "Real experiences from customers who have trusted Alderline Exteriors with their properties.",
  },
  areas: {
    eyebrow: "Service areas",
    heading: "Serving Chicago & the Surrounding Suburbs.",
    lead: "Find your community, or contact us to confirm availability for your property.",
    languages: "English and Spanish service available.",
  },
  resources: {
    eyebrow: "Exterior Insights",
    heading: "Know More. Plan With Confidence.",
    lead: "Practical guidance on roofing, siding, gutters, and exterior maintenance to help residential and commercial property owners make informed decisions.",
  },
  /** Up to five general FAQs, using the standard answers (Kevin, 20 Dec 2026) */
  faqs: [
    {
      question: "Do you offer free estimates?",
      answer:
        "Yes. We offer free estimates for eligible projects. Availability depends on location, project scope and scheduling. Any applicable inspection fees are disclosed before scheduling.",
    },
    {
      question: "Do you offer a warranty?",
      answer:
        "Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and applicable manufacturer warranties are outlined in your project agreement.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, checks, Zelle, credit cards and ACH payments. Any applicable payment fees are disclosed before payment.",
    },
    { question: "Do you work on commercial properties?", answer: "Yes. We provide exterior services for residential and commercial properties, subject to project requirements and availability." },
    { question: "Do you provide service in Spanish?", answer: "Yes. Our team provides customer service and project communication in both English and Spanish." },
  ] as { question: string; answer: string; pending?: boolean }[],
  cta: {
    heading: "Planning an exterior project?",
    text: "Get a clear estimate from our local team.",
  },
} as const

export const home: typeof homeDefaults =
  (cms_home as unknown as typeof homeDefaults | null) ?? homeDefaults
