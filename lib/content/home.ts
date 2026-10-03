/** homePage singleton (brief section 6) */
export const home = {
  seo: {
    title: "Roofing, Siding & Gutters in Chicago | Alderline Exteriors",
    description:
      "Roofing, siding, gutters and storm damage restoration on Chicago's northwest side and nearby suburbs. Call, request an estimate, or see a roof price online.",
  },
  hero: {
    heading: "One company for the whole outside of your home.",
    intro:
      "Roofing, siding, gutters and storm restoration on Chicago's northwest side. Clear findings, a written estimate, and a clean site when we leave.",
    image: "hero",
  },
  services: {
    heading: "Four services. One team.",
    lead: "Roofing, siding, gutters and storm restoration, coordinated by one team. No juggling separate contractors, and no gaps between trades.",
  },
  estimator: {
    heading: "See a roof price before anyone climbs a ladder.",
    text: "Most homeowners have to book a visit just to hear a number. Enter your address and see an estimated price range for your roof, measured from satellite imagery. A final price follows an on-site inspection.",
    steps: [
      {
        title: "Enter your address",
        text: "No visit, no phone call needed to start.",
      },
      {
        title: "Your roof is measured",
        text: "Roof size and pitch come from satellite imagery.",
      },
      {
        title: "See your price range",
        text: "Then book an inspection when you are ready.",
      },
    ],
  },
  why: {
    heading: "What you can expect",
    quote:
      "Alderline was created with the goal of building an exterior company that homeowners can rely on for clear communication, quality workmanship, transparency, and a professional experience from the initial inspection through completion.",
  },
  warranty: {
    heading: "Warranty in writing",
    text: "[Warranty terms pending from client: years, coverage, and workmanship vs manufacturer.]",
  },
  areas: {
    heading: "Where we work",
    lead: "Based on Chicago's northwest side, serving the city's north and northwest neighborhoods and the suburbs next door.",
  },
} as const
