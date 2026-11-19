import cms_home from "./cms/home.json"
/** homePage singleton (brief section 6) */
export const homeDefaults = {
  seo: {
    title: "Roofing, Siding & Gutters in Chicago | Alderline Exteriors",
    description:
      "Roofing, siding and gutters for homes and businesses in Chicago and nearby suburbs: shingle and flat roofs (TPO, EPDM, torch-down), siding, seamless gutters.",
  },
  hero: {
    eyebrow: "Roofing, siding & gutters in Chicago",
    /**
     * Each entry is one line of the H1; lines rise in sequence. Leads with
     * shingle roof replacement (client request 1, Nov 2026). Draft from
     * confirmed facts; swap in the client's own wording when it arrives.
     */
    lines: ["Shingle Roof Replacement", "in Chicago & the Suburbs."],
    intro:
      "Tear-off to the deck, a complete roof system underneath and a written estimate before work begins. Alderline also handles flat roofs, siding, gutters and storm damage for homes and commercial buildings.",
    image: "hero",
    secondary: { label: "How a roof replacement works", href: "/roofing/roof-replacement" },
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
    heading: "Roof replacement first. The whole exterior when you need it.",
    lead: "Roofing, siding and gutters for homes and commercial buildings, from a single repair to a complete exterior.",
  },
  standard: {
    eyebrow: "The Alderline Standard",
    heading: "A better experience from start to finish.",
    lead: "What you can expect on every job, whatever its size.",
  },
  process: {
    eyebrow: "How a project runs",
    heading: "Six steps, and you know each one before it happens.",
    lead: "No surprises on scope, schedule or price. You see the findings, approve the plan, and walk the finished work with us.",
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
    heading: "Recent work.",
    lead: "Real projects from our own job sites. No stock photos.",
  },
  reviews: {
    eyebrow: "What our clients say",
    heading: "Trusted by property owners across Chicago.",
  },
  areas: {
    eyebrow: "Where we work",
    heading: "Chicago's north and northwest side, and the suburbs next door.",
    lead: "Chicago's north and northwest side, Park Ridge, Norridge, Skokie, Des Plaines and nearby suburbs, close enough to inspect quickly and to come back when you need us.",
  },
  resources: {
    eyebrow: "Exterior Insights",
    heading: "Know More. Plan With Confidence.",
    lead: "Practical guidance on roofing, siding, gutters, and exterior maintenance to help residential and commercial property owners make informed decisions.",
  },
  cta: {
    text: "Whether you're planning a roof replacement, updating your siding, improving drainage, or addressing storm damage, Alderline Exteriors is ready to discuss your project and help you understand the next steps.",
  },
} as const

export const home: typeof homeDefaults =
  (cms_home as unknown as typeof homeDefaults | null) ?? homeDefaults
