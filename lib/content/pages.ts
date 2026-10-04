import type { Faq, Point } from "./types"

/** contactPage, aboutPage and legal pages (brief section 6) */

export const contact = {
  seo: {
    title: "Request an Estimate | Alderline Exteriors, Chicago",
    description:
      "Request a roofing, siding, gutter or storm damage estimate from Alderline Exteriors, or see an instant roof estimate online. Call (773) 453-4770.",
  },
  heading: "Request an estimate",
  intro:
    "Tell us about the home and what it needs. We reply with next steps and set up an inspection. If you want a number now, try the Instant Roof Estimate.",
  faqs: [
    {
      question: "How do we request an estimate?",
      answer:
        "Use the form on this page, call (773) 453-4770, or start the Instant Roof Estimate for a price range online. For a full estimate we inspect the home, then send written findings, photos and the estimate.",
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
  heading: "Built to be the exterior company you can rely on",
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
  expect: [
    {
      title: "Clear communication",
      text: "You always know what is happening, and we respond quickly.",
    },
    {
      title: "Honest recommendations",
      text: "What your home needs, not what costs the most.",
    },
    {
      title: "Professional estimates and documentation",
      text: "Clear findings, photos and a written estimate.",
    },
    {
      title: "Quality workmanship",
      text: "Attention to detail on every edge, seam and flashing.",
    },
    {
      title: "Clean job sites",
      text: "Your home and yard are left the way we found them.",
    },
    {
      title: "Follow-up",
      text: "Throughout the project and after it is done.",
    },
  ] satisfies Point[],
  close:
    "Based on Chicago's northwest side, serving the city's north and northwest neighborhoods, Park Ridge, Des Plaines, Skokie and Norridge.",
}
