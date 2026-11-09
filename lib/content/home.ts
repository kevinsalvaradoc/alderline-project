/** homePage singleton (brief section 6) */
export const home = {
  seo: {
    title: "Roofing, Siding & Gutters in Chicago | Alderline Exteriors",
    description:
      "Roofing, siding and gutters for homes and businesses in Chicago and nearby suburbs: shingle and flat roofs (TPO, EPDM, torch-down), siding, seamless gutters.",
  },
  hero: {
    eyebrow: "Residential & commercial exteriors",
    /** Each entry is one line of the H1; lines rise in sequence (client, Nov 2026: lead with services + location) */
    lines: ["Roofing, Siding & Gutters", "in Chicago & the Suburbs."],
    intro:
      "Shingle and flat roofs, siding and seamless gutters for homes and commercial buildings across Chicago's north and northwest side and the nearby suburbs. Every job starts with an inspection and a written estimate.",
    image: "hero",
  },
  services: {
    eyebrow: "Our services",
    heading: "Complete exterior solutions.",
    lead: "Roofing, siding and gutters for homes and commercial buildings, from a single repair to a complete exterior.",
  },
  standard: {
    eyebrow: "The Alderline Standard",
    heading: "A better experience from start to finish.",
    lead: "What you can expect on every job, whatever its size.",
    quote:
      "Property owners deserve straight answers, honest recommendations and work done right, from the first inspection to the final walkthrough.",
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
  beforeAfter: {
    eyebrow: "Before & after",
    heading: "See the change.",
    lead: "Drag across the photo to compare. Same roof, photographed from the same spot.",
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
