/** homePage singleton (brief section 6) */
export const home = {
  seo: {
    title: "Roofing, Siding & Gutters in Chicago | Alderline Exteriors",
    description:
      "Roofing, siding and gutters for residential and commercial properties in Chicago and nearby suburbs: shingle and flat roofing (TPO, EPDM, modified bitumen), siding, seamless gutters and storm restoration.",
  },
  hero: {
    eyebrow: "Chicago & surrounding suburbs",
    /** Each entry is one line of the H1; lines rise in sequence */
    lines: ["Roofing, Siding & Gutters.", "Built to a Higher Standard."],
    intro:
      "Alderline Exteriors provides roofing, siding, and gutter solutions for residential and commercial properties across Chicago's north and northwest side and nearby suburbs. From shingle and flat roofing systems to siding and drainage, we focus on careful workmanship, clear communication, and the details that matter.",
    image: "hero",
  },
  services: {
    eyebrow: "Our services",
    heading: "Complete exterior solutions.",
    lead: "Thoughtful roofing, siding, and gutter solutions for residential and commercial properties, with careful planning and attention to every detail.",
  },
  standard: {
    eyebrow: "The Alderline Standard",
    heading: "A better experience from start to finish.",
    lead: "Good results start long before installation. Every project gets careful planning, clear communication, professional execution and real attention to the details.",
    quote:
      "Alderline Exteriors was founded on a simple belief: property owners deserve clear communication, honest recommendations, careful workmanship, and a professional experience from the first inspection to the final walkthrough.",
  },
  process: {
    eyebrow: "How a project runs",
    heading: "Six steps, and you know each one before it happens.",
    lead: "No surprises on scope, schedule or price. You see the findings, approve the plan, and walk the finished work with us.",
  },
  craft: {
    eyebrow: "In the details",
    heading: "The Details Behind the Finish Make All the Difference.",
    text: "A well-built exterior is about more than what you see. Proper roof protection, moisture management, siding installation, and drainage all contribute to how a property performs over time. At Alderline, we pay attention to the details that help each system work as intended.",
    points: [
      {
        title: "Roofing Protection",
        text: "Proper flashing, underlayment, ventilation, and roof transitions help protect the structure beneath the surface.",
      },
      {
        title: "Siding & Moisture Control",
        text: "Weather barriers, flashing details, and careful installation help manage moisture and protect exterior walls.",
      },
      {
        title: "Gutter & Drainage Systems",
        text: "Proper sizing, slope, and downspout placement help manage runoff and direct water away from the building.",
      },
      {
        title: "Connected Exterior Systems",
        text: "Roofing, siding, and gutters work together. Thoughtful transitions between these systems help create a more complete exterior.",
      },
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
