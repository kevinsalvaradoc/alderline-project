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
      "Roofing, siding and gutter repairs and replacements for Chicago-area homes and businesses. Clear estimates, dependable communication and attention to the details that protect your property.",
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
    eyebrow: "Why Alderline",
    heading: "The Alderline Difference.",
    lead: "Our installation crews include skilled tradespeople with over 20 years of hands-on industry experience. We bring experienced craftsmanship, attention to detail and clear communication to each project.",
    points: [
      { title: "Quality Workmanship", text: "Careful, detail-oriented work on every project." },
      { title: "Durable Materials", text: "Materials suited to the property and to Chicago weather." },
      { title: "Dependable Service", text: "Clear communication and honest recommendations." },
    ],
  },
  process: {
    eyebrow: "How it works",
    heading: "Getting started is simple.",
    lead: "Three steps from your first call to the finished work.",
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
    lead: "See what our customers have to say about their experience working with Alderline Exteriors.",
  },
  areas: {
    eyebrow: "Service areas",
    heading: "Serving Chicago and the surrounding suburbs.",
    lead: "Find your community, or contact us to confirm availability for your property.",
    languages: "English and Spanish service available.",
  },
  resources: {
    eyebrow: "Exterior Insights",
    heading: "Know More. Plan With Confidence.",
    lead: "Practical guidance on roofing, siding, gutters, and exterior maintenance to help residential and commercial property owners make informed decisions.",
  },
  /** Brief v3: up to three general FAQs (approved answers) */
  faqs: [
    {
      question: "Do you offer free estimates?",
      answer:
        "We offer free estimates and initial inspections for eligible projects throughout Chicago and the surrounding suburbs. Appointment availability depends on location, project scope and our seasonal schedule. Any applicable charge is disclosed and agreed before scheduling.",
    },
    {
      question: "Do you offer a warranty?",
      answer:
        "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and any applicable manufacturer warranties are outlined in the project agreement.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, checks, Zelle, credit cards and ACH bank transfers. Any applicable payment fees are disclosed before payment.",
    },
  ] as { question: string; answer: string; pending?: boolean }[],
  cta: {
    heading: "Planning an exterior project?",
    text: "Get a clear estimate from our local team.",
  },
} as const

export const home: typeof homeDefaults =
  (cms_home as unknown as typeof homeDefaults | null) ?? homeDefaults
