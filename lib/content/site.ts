/**
 * siteSettings singleton (brief section 6). Everything here becomes editable in
 * Sanity. `null` means the client has not supplied it yet.
 */
export const site = {
  name: "Alderline Exteriors",
  legalName: "Alderline Exteriors LLC",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alderlineexteriors.com",
  phone: {
    display: "(773) 453-4770",
    href: "tel:+17734534770",
    e164: "+17734534770",
  },
  email: "support@alderlineexteriors.com",
  address: {
    street: "2842 N Milwaukee Ave",
    city: "Chicago",
    region: "IL",
    postalCode: "60618",
    /** Pending client confirmation (brief 12.1). Until true, the site is a service-area business. */
    public: false,
  },
  /** Pending (brief 13) */
  hours: null as string | null,
  /** Required on every page by 225 ILCS 335/5. Pending; the site does not go live without it. */
  licenseNumber: null as string | null,
  serviceAreaText:
    "Chicago's north and northwest side and the nearby suburbs, including Park Ridge, Des Plaines, Skokie and Norridge.",
  baseLocation: "Northwest side, Chicago",
  /** Pending (brief 13). The warranty block shows once this is set. */
  warrantyText: null as string | null,
  mission:
    "Alderline was created with the goal of building an exterior company that homeowners can rely on for clear communication, quality workmanship, transparency, and a professional experience from the initial inspection through completion.",
  social: [] as { label: string; href: string }[],
  /** Google Business Profile review link. Shows "Leave us a review" once set. */
  googleReviewUrl: null as string | null,
  /** Reviews page switch (brief section 3, item 11) */
  reviewsEnabled: false,
  /**
   * Verified credentials. Each line renders only once it is filled in and
   * checked against the source document. Never fill these with guesses.
   */
  credentials: {
    insured: false,
    insuranceText: null as string | null,
    certifications: [] as string[],
    manufacturers: [] as string[],
  },
  features: {
    /** Roofr Instant Estimator. Off until the final phase before launch. */
    instantEstimator: false,
  },
  /** Roofr Instant Estimator embed URL. Set NEXT_PUBLIC_ROOFR_ESTIMATOR_URL once the client's pricing is configured. */
  roofrEstimatorUrl: process.env.NEXT_PUBLIC_ROOFR_ESTIMATOR_URL ?? null,
} as const

/**
 * Short trust statements under the home hero. True today; "Licensed & Insured"
 * is added automatically once the license number and insurance are confirmed.
 */
export function trustPoints() {
  return [
    { icon: "craft", label: "Careful workmanship" },
    { icon: "talk", label: "Clear communication" },
    { icon: "building", label: "Residential & commercial" },
    { icon: "pin", label: "Chicago & surrounding suburbs" },
  ] as { icon: "craft" | "talk" | "doc" | "shield" | "pin" | "building"; label: string }[]
}

/** How every project runs, from first call to final walkthrough (brief 5) */
export const projectProcess = [
  {
    title: "Initial Consultation",
    text: "We discuss the property, what you are seeing, and the work you are considering.",
  },
  {
    title: "Inspection & Assessment",
    text: "We evaluate accessible roofing, siding and gutter conditions and photograph what we find.",
  },
  {
    title: "Written Estimate",
    text: "Clear findings and a written estimate outlining the recommended scope of work.",
  },
  {
    title: "Planning & Installation",
    text: "Materials and scheduling are coordinated, and the approved work is completed with care.",
  },
  {
    title: "Cleanup & Quality Review",
    text: "We clean the work area and check the completed work against the approved scope.",
  },
  {
    title: "Final Walkthrough",
    text: "We walk the finished work with you and answer any remaining questions.",
  },
] as const

/** The client's brand values (brief 12.5). Same wording on Home, About and service pages. */
export const values = [
  {
    title: "Clear, responsive communication",
    text: "You always know what is happening on your project, and you get a quick answer when you ask.",
  },
  {
    title: "Honest recommendations",
    text: "What the property needs, not what costs the most. If a repair will do, we say so.",
  },
  {
    title: "Estimates and documentation",
    text: "Clear findings, photos and a written estimate you can read line by line.",
  },
  {
    title: "Workmanship and detail",
    text: "Flashing, edges and transitions get the same attention as the parts everyone sees.",
  },
  {
    title: "Clean job sites",
    text: "Materials staged neatly and debris cleared, so the property is left the way we found it.",
  },
  {
    title: "Follow-up throughout",
    text: "We check in during the project and after it is done.",
  },
] as const

export const coreServices = [
  {
    id: "roofing",
    name: "Roofing",
    href: "/roofing",
    summary:
      "Residential and commercial roof installation, replacement, and repair, including asphalt shingles, TPO, EPDM, torch-down modified bitumen, and roof coatings.",
  },
  {
    id: "siding",
    name: "Siding",
    href: "/siding",
    summary:
      "Siding installation, replacement, and repair with a focus on weather protection, careful detailing, and a clean, lasting finish.",
  },
  {
    id: "gutters",
    name: "Gutters",
    href: "/gutters",
    summary:
      "Seamless gutters, downspouts, and drainage solutions designed to manage water and help protect your property's exterior.",
  },
  {
    id: "storm-damage-restoration",
    name: "Storm Damage & Restoration",
    href: "/storm-damage-restoration",
    summary:
      "Exterior inspections, damage assessments, and restoration services following wind, hail, and severe weather.",
  },
] as const
