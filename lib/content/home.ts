/** homePage singleton (brief section 6) */
export const home = {
  seo: {
    title: "Roofing, Siding & Gutters in Chicago | Alderline Exteriors",
    description:
      "Roof replacement, roof repair, flat roofing, siding, seamless gutters and storm damage restoration for Chicago and nearby suburbs. Written estimates, clean job sites.",
  },
  hero: {
    eyebrow: "Chicago & surrounding suburbs",
    /** Each entry is one line of the H1; lines rise in sequence */
    lines: ["Roofing, Siding & Gutters.", "Built to a Higher Standard."],
    intro:
      "Alderline Exteriors provides roofing, siding, gutters and storm restoration for homes across Chicago and the nearby suburbs. Careful workmanship, attention to detail and clear communication, from the first inspection to the final walkthrough.",
    image: "hero",
  },
  services: {
    eyebrow: "Our services",
    heading: "Complete exterior solutions.",
    lead: "Roof replacements and repairs, flat roofs, siding, seamless gutters and storm restoration, planned and built by one team so every edge and transition fits.",
  },
  standard: {
    eyebrow: "The Alderline Standard",
    heading: "A better experience from start to finish.",
    lead: "Good results start long before installation. Every project gets careful planning, clear communication, professional execution and real attention to the details.",
    quote:
      "Alderline was created with the goal of building an exterior company that homeowners can rely on for clear communication, quality workmanship, transparency, and a professional experience from the initial inspection through completion.",
  },
  process: {
    eyebrow: "How a project runs",
    heading: "Six steps, and you know each one before it happens.",
    lead: "No surprises on scope, schedule or price. You see the findings, approve the plan, and walk the finished work with us.",
  },
  craft: {
    eyebrow: "In the details",
    heading: "The parts you never see decide how long a roof lasts.",
    text: "Most leaks start at the edges and transitions, not in the middle of a slope. Ice and water protection at the eaves and valleys, flashing at every wall and chimney, balanced ventilation, and drip edge that sends water into the gutters. We treat those details as the job, not the extras.",
    points: [
      "Ice and water protection at eaves and valleys",
      "New flashing at chimneys, walls and vents",
      "Balanced intake and exhaust ventilation",
      "Roof edge, gutters and siding planned together",
    ],
  },
  projects: {
    eyebrow: "Featured projects",
    heading: "Craftsmanship you can see.",
    lead: "Roofing and exterior projects where careful planning, quality materials and attention to detail come together.",
  },
  beforeAfter: {
    eyebrow: "Before & after",
    heading: "The difference is in the details.",
    lead: "See how quality materials and careful installation change a home's appearance, protection and value.",
  },
  reviews: {
    eyebrow: "What our clients say",
    heading: "Trusted by homeowners across Chicago.",
  },
  areas: {
    eyebrow: "Where we work",
    heading: "Chicago's north and northwest side, and the suburbs next door.",
    lead: "Based on Chicago's northwest side, close enough to inspect quickly and to come back when you need us.",
  },
  resources: {
    eyebrow: "Homeowner guides",
    heading: "Know what you are buying before anyone climbs a ladder.",
  },
} as const
