import type { Faq, Point } from "./types"

/** contactPage, aboutPage and legal pages (brief section 6) */

export const contact = {
  seo: {
    title: "Request an Estimate | Alderline Exteriors, Chicago",
    description:
      "Request a roofing, siding, gutter or storm damage estimate from Alderline Exteriors in Chicago. Inspection, photos and a written estimate. Call (773) 453-4770.",
  },
  heading: "Let’s talk about your exterior.",
  intro:
    "Tell us about the home and what it needs. We reply with next steps, set up an inspection, and send written findings, photos and a line-by-line estimate.",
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
      "Alderline Exteriors is an exterior company on Chicago's northwest side: roofing, siding, gutters and storm restoration, coordinated by one team.",
  },
  heading: "An exterior company built on doing it properly.",
  intro:
    "Alderline Exteriors was started on Chicago's northwest side with one goal: to be the exterior company homeowners can rely on, from the first inspection to the final walkthrough.",
  story: [
    "We built Alderline around what homeowners care about most on an exterior project: knowing what is happening, understanding what they are paying for, and having one team responsible for the roof, siding, gutters and storm repairs.",
    "Every job starts with an inspection and photos, and ends with a walkthrough. In between, you get straight answers, a written estimate you can read line by line, and a clean site at the end of each day.",
  ],
  oneCompany: {
    heading: "One company",
    text: "Roofing, siding, gutters and storm restoration, coordinated by one team. No juggling separate contractors, and no gaps between trades.",
  },
  standard: {
    eyebrow: "The Alderline Standard",
    heading: "How every project is run.",
    lead: "Craftsmanship, attention to detail, transparent communication and respect for your property, on every job, whatever its size.",
  },
  credentials: {
    eyebrow: "Credentials & warranty",
    heading: "Verified, in writing.",
  },
  close:
    "Based on Chicago's northwest side, serving the city's north and northwest neighborhoods, Park Ridge, Des Plaines, Skokie and Norridge.",
}
