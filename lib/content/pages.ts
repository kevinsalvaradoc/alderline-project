import type { Faq, Point } from "./types"

/** contactPage, aboutPage and legal pages (brief section 6) */

export const contact = {
  seo: {
    title: "Contact Alderline Exteriors | Request an Estimate in Chicago",
    description:
      "Contact Alderline Exteriors for residential and commercial roofing, siding, gutters, and storm restoration in Chicago and nearby suburbs.",
  },
  heading: "Let’s talk about your exterior.",
  intro:
    "Whether you're planning a roof replacement, updating your siding, installing new gutters, or addressing storm damage, Alderline Exteriors is ready to discuss your residential or commercial project. Tell us a little about what you need, and we'll help you understand the next steps.",
  form: {
    heading: "Tell Us About Your Project.",
    text: "Share a few details about your property and the work you're considering. We'll review your request and contact you to discuss the next steps.",
  },
  serviceArea: "Chicago's north and northwest side and nearby suburbs.",
  thanks: {
    heading: "Thank You for Contacting Alderline Exteriors.",
    text: "Your request has been received. We appreciate your interest and will follow up to discuss your project and the next steps.",
  },
  next: [
    {
      title: "We get in touch",
      text: "A call, text or email, your choice, to talk through the project and set a time.",
    },
    {
      title: "Inspection and photos",
      text: "We inspect the home and photograph what we find.",
    },
    {
      title: "Written estimate",
      text: "Clear findings and a line-by-line estimate. If a repair will do, we say so.",
    },
  ] satisfies Point[],
  faqs: [
    {
      question: "How do we request an estimate?",
      answer:
        "Use the form on this page or call (773) 453-4770. We inspect the home, then send written findings, photos and the estimate.",
    },
    {
      question: "What areas do you service?",
      answer:
        "Chicago's north and northwest side and nearby suburbs, including Park Ridge, Des Plaines, Skokie and Norridge. If you are close by and not sure, call and ask.",
    },
  ] satisfies Faq[],
}

export const about = {
  seo: {
    title: "About Alderline Exteriors | Chicago Exterior Contractor",
    description:
      "Learn about Alderline Exteriors, providing residential and commercial roofing, siding, gutters, and exterior restoration services in Chicago and nearby suburbs.",
  },
  heading: "An exterior company built on doing it properly.",
  intro:
    "Alderline Exteriors was established with a straightforward vision: to bring a more thoughtful, professional approach to exterior construction. Serving residential and commercial properties throughout Chicago and the surrounding suburbs, we focus on careful workmanship, honest recommendations, clear communication, and attention to the details that matter.",
  story: {
    eyebrow: "Our story",
    heading: "Built Around a Better Way of Doing Business.",
    body: [
      "Alderline Exteriors was created around the belief that exterior construction should be a more straightforward, professional experience. Property owners deserve to understand the work being recommended, know what to expect throughout the project, and feel confident that the important details are being addressed.",
      "Our approach is centered on clear communication, thoughtful planning, careful workmanship, and respect for every property we work on.",
    ],
  },
  coordinated: {
    eyebrow: "Roofing, siding & gutters",
    heading: "One Exterior. A Coordinated Approach.",
    body: [
      "Roofing, siding, and gutters are separate systems, but the way they connect plays an important role in protecting a building. From roof edges and flashing to siding transitions and drainage, the details between these systems matter.",
      "Alderline approaches exterior projects with an understanding of how these components work together, helping property owners make informed decisions about repairs, replacements, and improvements.",
    ],
    /** What residential and commercial property owners come to us for */
    capabilities: [
      { name: "Asphalt shingle roofing", href: "/roofing/roof-replacement" },
      { name: "TPO and EPDM roofing", href: "/roofing/flat-roofing" },
      { name: "Torch-down modified bitumen", href: "/roofing/flat-roofing" },
      { name: "Roof repairs and replacements", href: "/roofing/roof-repair" },
      { name: "Roof painting and coatings", href: "/roofing" },
      { name: "Siding installation and replacement", href: "/siding" },
      { name: "Seamless gutter systems", href: "/gutters" },
      { name: "Storm damage restoration", href: "/storm-damage-restoration" },
    ],
  },
  values: {
    eyebrow: "Our values",
    heading: "What Alderline Stands For.",
    items: [
      {
        title: "Honest Recommendations",
        text: "We explain what we observe and recommend appropriate solutions based on the property's condition and project requirements.",
      },
      {
        title: "Clear Communication",
        text: "Property owners should understand the scope of work, expectations, and next steps throughout their project.",
      },
      {
        title: "Attention to Detail",
        text: "We pay attention to the installation details, materials, transitions, and finishing work that make a well-executed exterior project.",
      },
      {
        title: "Respect for Your Property",
        text: "We approach each project with consideration for the property, surrounding areas, site organization, and the overall customer experience.",
      },
    ] satisfies Point[],
  },
  mission:
    "At Alderline Exteriors, our goal is simple: deliver exterior construction services with integrity, attention to detail, and clear communication. We believe every property deserves thoughtful recommendations, careful workmanship, and a professional experience from the first conversation to the final walkthrough.",
  approach: {
    eyebrow: "Our approach",
    heading: "A Thoughtful Approach From Start to Finish.",
    steps: [
      {
        title: "Understanding the Property",
        text: "We begin by discussing the project and evaluating the conditions relevant to the proposed work.",
      },
      {
        title: "Clear Recommendations",
        text: "We explain the available options and provide a written estimate outlining the recommended scope.",
      },
      {
        title: "Careful Planning",
        text: "We coordinate materials, scheduling, and important project details before work begins.",
      },
      {
        title: "Professional Execution",
        text: "We focus on workmanship, communication, site organization, and the details relevant to the approved work.",
      },
      {
        title: "Final Review",
        text: "We review the completed project and address remaining questions.",
      },
    ] satisfies Point[],
  },
  areas:
    "Alderline Exteriors serves residential and commercial property owners throughout Chicago's north and northwest side and nearby suburbs, including Park Ridge, Norridge, Skokie, Des Plaines, and surrounding communities.",
  credentials: {
    eyebrow: "Credentials & warranty",
    heading: "Verified, in writing.",
  },
  cta: {
    text: "Whether you're planning roofing, siding, gutter work, or exterior restoration, Alderline Exteriors is ready to discuss your project and help you understand the next steps.",
  },
}

/** Resources section, presented as "Exterior Insights" (client, Oct 2026) */
export const insights = {
  seo: {
    title: "Exterior Insights & Roofing Guides | Alderline Exteriors",
    description:
      "Explore helpful roofing, siding, gutter, and exterior maintenance guides from Alderline Exteriors for residential and commercial property owners in Chicago.",
  },
  heading: "Know More. Plan With Confidence.",
  intro:
    "Explore practical guidance on roofing, siding, gutters, storm restoration, and exterior maintenance. Alderline Exteriors provides straightforward information to help residential and commercial property owners understand their options and make informed decisions.",
  /** Category order. A category shows only once it has a published article. */
  categories: [
    "Roofing",
    "Flat Roofing",
    "Siding",
    "Gutters",
    "Storm Damage",
    "Exterior Maintenance",
  ] as const,
  cta: {
    title: "Ready to Discuss Your Exterior Project?",
    text: "Whether you're researching roofing options, considering new siding, planning gutter improvements, or evaluating storm damage, Alderline Exteriors is here to help you take the next step.",
  },
  articleCta: {
    title: "Have Questions About Your Exterior Project?",
    text: "Whether you're planning roofing, siding, gutter work, or exterior repairs, Alderline Exteriors can help you understand your options and discuss the next steps.",
  },
}
