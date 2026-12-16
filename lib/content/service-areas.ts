import type { Faq, Point } from "./types"
import cms_serviceAreas from "./cms/serviceAreas.json"
import cms_coverage from "./cms/coverage.json"

/**
 * Service Areas page and shared town-page content. Copy approved by the client
 * (Oct 2026). No physical offices in each town, no claims about specific
 * municipal rules here (those live, with sources, in towns.ts), and no promise
 * of coverage outside the primary communities.
 */
export const serviceAreasDefaults = {
  seo: {
    title: "Roofing, Siding & Gutters in Chicago & Suburbs | Alderline",
    description:
      "Residential and commercial roofing, siding, gutters and storm restoration across Chicago, Park Ridge, Norridge, Skokie and nearby suburbs.",
  },
  hero: {
    eyebrow: "Where we work",
    heading: "Roofing, Siding & Gutters Across Chicago & Nearby Suburbs.",
    intro:
      "Alderline Exteriors provides residential and commercial roofing, siding, gutters and storm restoration throughout Chicago's north and northwest side and surrounding suburbs, from roof replacements on homes to flat roofs on commercial buildings.",
  },
  cities: {
    eyebrow: "Cities & communities",
    heading: "Proudly Serving Chicago & the Surrounding Communities.",
    lead: "From Chicago neighborhoods to nearby suburban communities, Alderline Exteriors provides roofing, siding, gutter, and exterior restoration services for residential and commercial properties. Explore our primary service areas below.",
    note: "Near one of these communities but not sure you are in our area? Call (773) 453-4770 or send a request, and we will confirm.",
  },
  services: {
    eyebrow: "Services throughout our area",
    heading: "Roofing, siding and gutters, plus storm restoration.",
    items: [
      {
        name: "Roofing",
        href: "/roofing",
        text: "Residential and commercial roofing services, including roof replacement, repairs, asphalt shingles, TPO, EPDM, torch-down modified bitumen, and roof coatings.",
      },
      {
        name: "Siding",
        href: "/siding",
        text: "Siding installation, replacement and repairs, including the weather barrier and trim.",
      },
      {
        name: "Gutters",
        href: "/gutters",
        text: "Seamless gutter installation, replacement, downspouts, and drainage solutions.",
      },
      {
        name: "Storm Damage & Restoration",
        href: "/resources/what-to-do-after-hail-or-wind-damage",
        text: "Exterior inspections and restoration services following wind, hail, and severe weather.",
      },
    ],
  },
  climate: {
    eyebrow: "Local weather",
    heading: "Exterior Solutions for Chicago's Climate.",
    lead: "Properties throughout Chicago and the surrounding suburbs experience changing weather conditions, including snow, ice, heavy rain, strong winds, and seasonal temperature fluctuations. Roofing, siding, and gutter systems all play important roles in helping buildings manage these conditions.",
    items: [
      {
        title: "Roofing & Weather Protection",
        text: "Roofing materials, flashing, ventilation where applicable, and drainage details help protect properties against seasonal weather exposure.",
      },
      {
        title: "Siding & Moisture Management",
        text: "Proper siding installation, weather-resistant barriers, and flashing details help manage moisture and protect exterior wall assemblies.",
      },
      {
        title: "Gutters & Drainage",
        text: "Appropriately designed gutters and downspouts help collect roof runoff and direct water toward suitable discharge locations.",
      },
    ] satisfies Point[],
  },
  permits: {
    heading: "Permits & local requirements",
    text: "Permit requirements and construction regulations can vary depending on the municipality and project scope. Before work begins, applicable requirements should be reviewed so the project can be planned appropriately. Not every project requires a permit; when one is required for our work, Alderline takes care of obtaining it. Each town page notes the local rules we have verified with the municipality.",
  },
  faqs: [
    {
      question: "What areas does Alderline Exteriors serve?",
      answer:
        "Chicago's north and northwest side, including neighborhoods such as Edison Park, Norwood Park, Jefferson Park and Portage Park, and nearby suburbs including Park Ridge, Norridge, Skokie and Des Plaines.",
    },
    {
      question: "Do you provide roofing, siding, and gutter services in Park Ridge?",
      answer:
        "Yes. We provide roofing, siding, gutters and storm restoration in Park Ridge for residential and commercial properties. See our {Park Ridge page}(/service-areas/park-ridge-il) for local details.",
    },
    {
      question: "Do you work on commercial properties?",
      answer:
        "Yes. Along with homes and multi-unit residential buildings, we work on small commercial buildings, retail and office properties, mixed-use buildings and suitable commercial flat roofing projects.",
    },
    {
      question: "Do you install TPO, EPDM and modified bitumen roofing?",
      answer:
        "Yes. We install TPO, EPDM and torch-down modified bitumen systems on flat and low-slope roofs, and offer roof coatings for suitable roofs. See {Flat Roofing}(/roofing#flat-roofing) for more.",
    },
    {
      question: "Do you serve Chicago two-flats and multi-unit buildings?",
      answer:
        "Yes. Two-flats and multi-unit buildings are common across the north and northwest side, often with a flat roof behind a parapet, and we work on their roofing, siding and gutters.",
    },
    {
      question: "How can I confirm whether my property is within your service area?",
      answer:
        "Call (773) 453-4770 or {send an estimate request}(/contact) with the property address, and we will confirm whether we can take on the project.",
    },
    {
      question: "Do permit requirements vary by city?",
      answer:
        "Yes. Permit requirements and construction rules vary by municipality and by the scope of the project, and not every project needs one. When a permit is required for our work, Alderline takes care of obtaining it.",
    },
  ] satisfies Faq[],
  cta: {
    title: "Have a Project in Our Service Area?",
    text: "Whether you're planning roofing, siding, gutter work, or exterior restoration in Chicago or a nearby suburb, Alderline Exteriors is ready to discuss your project and help you understand the next steps.",
  },
}

export const serviceAreas: typeof serviceAreasDefaults =
  (cms_serviceAreas as unknown as typeof serviceAreasDefaults | null) ?? serviceAreasDefaults

/** Property types welcomed on every town page */
export const coverageDefaults = {
  heading: "Residential & commercial properties.",
  residential: [
    "Single-family homes",
    "Two-flats",
    "Multi-unit residential buildings",
    "Residential additions and renovations",
  ],
  commercial: [
    "Small commercial buildings",
    "Retail and office properties",
    "Mixed-use buildings",
    "Suitable commercial flat roofing projects",
  ],
}

export const coverage: typeof coverageDefaults =
  (cms_coverage as unknown as typeof coverageDefaults | null) ?? coverageDefaults
