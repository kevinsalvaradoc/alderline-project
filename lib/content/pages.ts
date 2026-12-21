import type { Faq, Point, TeamMember } from "./types"
import cms_contact from "./cms/contact.json"
import cms_about from "./cms/about.json"
import cms_insights from "./cms/insights.json"

/** contactPage, aboutPage and legal pages (brief section 6) */

export const contactDefaults = {
  seo: {
    title: "Request a Free Estimate | Alderline Exteriors, Chicago",
    description:
      "Contact Alderline Exteriors for residential and commercial roofing, siding, gutters and interior restoration in Chicago and nearby suburbs.",
  },
  // Brief v2 (Dec 2026)
  heading: "Request a Free Estimate",
  intro:
    "Tell us about your project. We offer free estimates for eligible roofing, siding, gutter and interior restoration projects throughout Chicago and the surrounding suburbs. Our team will contact you to discuss your needs, confirm availability and coordinate the next steps.",
  form: {
    heading: "Tell us about your project.",
    text: "We'll contact you to discuss next steps.",
  },
  serviceArea: "Chicago and the surrounding suburbs.",
  thanks: {
    // Brief v2 success copy
    heading: "Thanks for reaching out to Alderline Exteriors.",
    text: "We've received your request and will contact you to discuss your project.",
  },
  /** Confirmation email to the visitor (only when they gave an email address) */
  confirmationEmail: {
    subject: "We received your estimate request | Alderline Exteriors",
    heading: "Thank you for contacting Alderline Exteriors.",
    text: "Your request has been received. We will follow up to discuss your project and the next steps.",
    summaryLabel: "What you sent us",
    urgent: "If it is urgent, call us at",
    signoff: "Alderline Exteriors",
  },
  next: [
    {
      title: "Initial Consultation",
      text: "Our team contacts you to discuss your project and coordinate an appointment.",
    },
    {
      title: "Property Assessment",
      text: "We evaluate the affected areas, document our findings and discuss available solutions.",
    },
    {
      title: "Written Estimate",
      text: "Receive clear recommendations, a detailed scope of work and transparent project pricing.",
    },
  ] satisfies Point[],
  faqs: [
    {
      question: "Do you offer free estimates?",
      answer:
        "Yes. We offer free estimates for eligible projects. Availability depends on location, project scope and scheduling. Any applicable inspection fees are disclosed before scheduling.",
    },
    {
      question: "What areas do you service?",
      answer:
        "Chicago and the surrounding suburbs. If your property is outside our listed cities, contact us to confirm availability.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, checks, Zelle, credit cards and ACH payments. Any applicable payment fees are disclosed before payment.",
    },
    { question: "Do you work on commercial properties?", answer: "Yes. We provide exterior services for residential and commercial properties, subject to project requirements and availability." },
    { question: "Do you provide service in Spanish?", answer: "Yes. Our team provides customer service and project communication in both English and Spanish." },
  ] satisfies Faq[],
}

export const contact: typeof contactDefaults =
  (cms_contact as unknown as typeof contactDefaults | null) ?? contactDefaults

export const aboutDefaults = {
  seo: {
    title: "About Alderline Exteriors | Chicago Exterior Contractor",
    description:
      "Learn about Alderline Exteriors, providing residential and commercial roofing, siding, gutters and interior restoration in Chicago and nearby suburbs.",
  },
  // Brief v2 (Dec 2026)
  heading: "A Local Team. A Clear Approach.",
  intro:
    "Alderline Exteriors is a locally owned and operated exterior contracting company serving residential and commercial properties throughout Chicago and the surrounding suburbs. We combine experienced installation crews, professional project management and dependable customer service to deliver quality results.",
  story: {
    eyebrow: "Our story",
    heading: "Built Around a Better Way of Doing Business.",
    body: [
      "Alderline Exteriors was built around a straightforward approach: quality work, honest recommendations and clear communication. We believe property owners should understand what is being recommended, why it matters and what to expect throughout their project.",
      "From the initial consultation to the final walkthrough, our focus is on professional service, organized project execution and attention to detail.",
    ],
  },
  coordinated: {
    eyebrow: "Roofing, siding & gutters",
    heading: "One Exterior. A Coordinated Approach.",
    body: [
      "Roofing, siding and gutters are separate systems, but the way they connect plays an important role in protecting a building. From roof edges and flashing to siding transitions and drainage, the details between these systems matter.",
      "Alderline approaches exterior projects with an understanding of how these components work together, helping property owners make informed decisions about repairs, replacements and improvements.",
    ],
    /** What residential and commercial property owners come to us for */
    capabilities: [
      { name: "Asphalt shingle roofing", href: "/roofing#shingle-roofing" },
      { name: "TPO and EPDM roofing", href: "/roofing#flat-roofing" },
      { name: "Torch-down modified bitumen", href: "/roofing#flat-roofing" },
      { name: "Roof repairs and replacements", href: "/roofing#roof-repairs" },
      { name: "Roof painting and coatings", href: "/roofing" },
      { name: "Siding installation and replacement", href: "/siding" },
      { name: "Seamless gutter systems", href: "/gutters" },
      { name: "Interior restoration after roof leaks", href: "/interior-restoration" },
    ],
  },
  mission:
    "To protect and improve properties through quality craftsmanship, honest communication and dependable service, building lasting relationships with the customers and communities we serve.",
  areas:
    "Alderline Exteriors serves residential and commercial property owners throughout Chicago and the surrounding suburbs. Outside our listed cities? Contact us to confirm availability.",
  /**
   * Team. Names, roles and bios exactly as supplied (Kevin, 20 Dec 2026,
   * including the Co-Owner titles). Add `bio` (the client's own words)
   * and `photo` once supplied and they show automatically.
   */
  team: {
    eyebrow: "The team",
    heading: "Meet the team.",
    intro: "The people who run Alderline day to day.",
    members: [
      {
        name: "Kevin A.",
        role: "General Manager & Co-Owner",
        bio: "Kevin brings six years of business management experience across property maintenance, landscaping and construction. He oversees business operations, customer relations, financial management and company development, with an emphasis on professionalism, clear communication and a positive customer experience.",
      },
      {
        name: "Jeffry V.",
        role: "Operations Manager & Co-Owner",
        bio: "Jeffry brings hands-on construction experience and three years of job-site leadership as a foreman, specializing in roofing, siding and gutters. He oversees field operations, crew coordination, installation standards and quality control, ensuring projects are completed with care and attention to detail.",
      },
    ] as TeamMember[],
  },
  credentials: {
    eyebrow: "Credentials & warranty",
    heading: "Verified, in writing.",
  },
  cta: {
    text: "Whether you're planning roofing, siding, gutter work or interior restoration, Alderline Exteriors is ready to discuss your project and help you understand the next steps.",
  },
}

export const about: typeof aboutDefaults =
  (cms_about as unknown as typeof aboutDefaults | null) ?? aboutDefaults

/** Resources section, presented as "Exterior Insights" (client, Oct 2026) */
export const insightsDefaults = {
  seo: {
    title: "Exterior Insights & Roofing Guides | Alderline Exteriors",
    description:
      "Explore helpful roofing, siding, gutter, and exterior maintenance guides from Alderline Exteriors for residential and commercial property owners in Chicago.",
  },
  heading: "Know More. Plan With Confidence.",
  intro:
    "Explore practical guidance on roofing, siding, gutters, interior restoration and exterior maintenance. Alderline Exteriors provides straightforward information to help residential and commercial property owners understand their options and make informed decisions.",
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

export const insights: typeof insightsDefaults =
  (cms_insights as unknown as typeof insightsDefaults | null) ?? insightsDefaults
