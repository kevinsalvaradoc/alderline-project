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
    title: "Chicago & Suburban Service Areas | Alderline",
    description:
      "Residential and commercial roofing, siding, gutters and interior restoration across Chicago and nine nearby suburbs, from Park Ridge and Skokie to Arlington Heights and Elmhurst.",
  },
  hero: {
    eyebrow: "Where we work",
    heading: "Serving Chicago & the Surrounding Suburbs.",
    intro:
      "Alderline Exteriors provides professional roofing, siding, gutter and interior restoration services for residential and commercial properties throughout Chicago and neighboring communities.",
  },
  cities: {
    eyebrow: "Cities & communities",
    heading: "Proudly Serving Chicago & the Surrounding Communities.",
    lead: "We proudly serve homeowners, property managers and businesses throughout Chicago and the surrounding suburbs. Explore our primary service areas below or contact our team to confirm availability for your property.",
    note: "Near one of these communities but not sure you are in our area? Call (773) 453-4770 or send a request, and we will confirm.",
  },
  services: {
    eyebrow: "Services throughout our area",
    heading: "Roofing, siding and gutters, plus interior restoration.",
    items: [
      {
        name: "Roofing",
        href: "/roofing",
        text: "Residential and commercial roofing services, including roof replacement, repairs, asphalt shingles, TPO, EPDM, torch-down modified bitumen and roof coatings.",
      },
      {
        name: "Siding",
        href: "/siding",
        text: "Siding installation, replacement and repairs, including the weather barrier and trim.",
      },
      {
        name: "Gutters",
        href: "/gutters",
        text: "Seamless gutter installation, replacement, downspouts and drainage solutions.",
      },
      {
        name: "Interior Restoration",
        href: "/interior-restoration",
        text: "Repairs to ceilings, walls and finishes damaged by exterior water intrusion.",
      },
    ],
  },
  climate: {
    eyebrow: "Local weather",
    heading: "Exterior Solutions for Chicago's Climate.",
    lead: "Properties throughout Chicago and the surrounding suburbs experience changing weather conditions, including snow, ice, heavy rain, strong winds and seasonal temperature fluctuations. Roofing, siding and gutter systems all play important roles in helping buildings manage these conditions.",
    items: [
      {
        title: "Roofing & Weather Protection",
        text: "Roofing materials, flashing, ventilation where applicable and drainage details help protect properties against seasonal weather exposure.",
      },
      {
        title: "Siding & Moisture Management",
        text: "Proper siding installation, weather-resistant barriers and flashing details help manage moisture and protect exterior wall assemblies.",
      },
      {
        title: "Gutters & Drainage",
        text: "Appropriately designed gutters and downspouts help collect roof runoff and direct water toward suitable discharge locations.",
      },
    ] satisfies Point[],
  },
  permits: {
    heading: "Permits & local requirements",
    text: "Permit and contractor registration requirements vary by municipality and project scope. Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement.",
  },
  faqs: [
    {
      question: "What areas does Alderline Exteriors serve?",
      answer:
        "Chicago and the surrounding suburbs, including Park Ridge, Des Plaines, Skokie, Norridge, Niles, Glenview, Mount Prospect, Arlington Heights and Elmhurst. If your property is outside our listed cities, contact us to confirm availability.",
    },
    {
      question: "Do you provide roofing, siding and gutter services in Park Ridge?",
      answer:
        "Yes. We provide roofing, siding, gutters and interior restoration in Park Ridge for residential and commercial properties. See our {Park Ridge page}(/service-areas/park-ridge-il) for local details.",
    },
    {
      question: "Do you work on commercial properties?",
      answer:
        "Yes. We provide exterior services for residential and commercial properties, subject to project requirements and availability.",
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
        "Yes. Permit and contractor registration requirements vary by municipality and project scope. Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement.",
    },
  ] satisfies Faq[],
  cta: {
    title: "Have a Project in Our Service Area?",
    text: "Whether you're planning roofing, siding, gutter work or interior restoration in Chicago or a nearby suburb, Alderline Exteriors is ready to discuss your project and help you understand the next steps.",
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
