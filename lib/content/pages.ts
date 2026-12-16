import type { Faq, Point, TeamMember } from "./types"
import cms_contact from "./cms/contact.json"
import cms_about from "./cms/about.json"
import cms_insights from "./cms/insights.json"

/** contactPage, aboutPage and legal pages (brief section 6) */

export const contactDefaults = {
  seo: {
    title: "Request a Free Estimate | Alderline Exteriors, Chicago",
    description:
      "Contact Alderline Exteriors for residential and commercial roofing, siding, gutters, and storm restoration in Chicago and nearby suburbs.",
  },
  // Brief v2 (Dec 2026)
  heading: "Request a Free Estimate",
  intro:
    "Tell us a little about your project. We offer free estimates and initial inspections for eligible projects throughout Chicago and the surrounding suburbs. Appointment availability depends on location, project scope and our seasonal schedule. Any applicable charge is disclosed and agreed before scheduling.",
  form: {
    heading: "Tell us about your project.",
    text: "We'll contact you to discuss next steps.",
  },
  serviceArea: "Chicago and the surrounding suburbs.",
  thanks: {
    // Brief v2 success copy
    heading: "Thanks for reaching out to Alderline Exteriors.",
    text: "We’ve received your request and will contact you to discuss your project.",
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
      title: "We get in touch",
      text: "We call you to talk through the project and set a time.",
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
        "Chicago and the surrounding suburbs. If your property is outside our listed cities, contact us to confirm availability.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, checks, Zelle, credit cards and ACH bank transfers. Any applicable payment fees are disclosed before payment.",
    },
  ] satisfies Faq[],
}

export const contact: typeof contactDefaults =
  (cms_contact as unknown as typeof contactDefaults | null) ?? contactDefaults

export const aboutDefaults = {
  seo: {
    title: "About Alderline Exteriors | Chicago Exterior Contractor",
    description:
      "Learn about Alderline Exteriors, providing residential and commercial roofing, siding, gutters, and exterior restoration services in Chicago and nearby suburbs.",
  },
  // Brief v2 (Dec 2026)
  heading: "A Local Team. A Clear Approach.",
  intro:
    "Alderline Exteriors provides roofing, siding and gutter solutions for residential and commercial properties throughout Chicago and the surrounding suburbs. Our team includes skilled tradespeople with over 20 years of hands-on industry experience.",
  story: {
    eyebrow: "Our story",
    heading: "Built Around a Better Way of Doing Business.",
    body: [
      "We combine hands-on craftsmanship with professional project management, clear communication and dependable service. We serve customers in English and Spanish.",
      "You should understand what is being recommended and why, know what to expect at each step, and see the finished work before anyone calls it done. In practice that means honest recommendations, a written estimate, an organized job site and a walkthrough at the end of every project.",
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
      { name: "Asphalt shingle roofing", href: "/roofing#shingle-roofing" },
      { name: "TPO and EPDM roofing", href: "/roofing#flat-roofing" },
      { name: "Torch-down modified bitumen", href: "/roofing#flat-roofing" },
      { name: "Roof repairs and replacements", href: "/roofing#roof-repairs" },
      { name: "Roof painting and coatings", href: "/roofing" },
      { name: "Siding installation and replacement", href: "/siding" },
      { name: "Seamless gutter systems", href: "/gutters" },
      { name: "Storm damage restoration", href: "/resources/what-to-do-after-hail-or-wind-damage" },
      { name: "Interior restoration after roof leaks", href: "/interior-restoration" },
    ],
  },
  mission:
    "Our goal is simple: honest exterior work, explained clearly and done properly, from the first conversation to the final walkthrough.",
  areas:
    "Alderline Exteriors serves residential and commercial property owners throughout Chicago and the surrounding suburbs. Outside our listed cities? Contact us to confirm availability.",
  /**
   * Team (client, Nov 2026). Names and roles exactly as supplied; the client
   * asked not to be described as owners. Add `bio` (the client's own words)
   * and `photo` once supplied and they show automatically.
   */
  team: {
    eyebrow: "The team",
    heading: "Meet the team.",
    intro: "The people who run Alderline day to day.",
    members: [
      {
        name: "Kevin A.",
        role: "General Manager",
        bio: "Kevin has six years of business management experience across property maintenance, landscaping and general contracting. He oversees business operations, customer relations and company development, with a focus on clear communication and a professional customer experience.",
      },
      {
        name: "Jeffry V.",
        role: "Operations Manager",
        bio: "Jeffry brings three years of job-site leadership as a foreman, broad trade knowledge and a specialty in roofing, siding and gutters. He oversees and performs field work, coordinates crews and focuses on quality workmanship and efficient project execution.",
      },
    ] as TeamMember[],
  },
  credentials: {
    eyebrow: "Credentials & warranty",
    heading: "Verified, in writing.",
  },
  cta: {
    text: "Whether you're planning roofing, siding, gutter work, or exterior restoration, Alderline Exteriors is ready to discuss your project and help you understand the next steps.",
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

export const insights: typeof insightsDefaults =
  (cms_insights as unknown as typeof insightsDefaults | null) ?? insightsDefaults
