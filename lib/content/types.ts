/**
 * Content types. Mirrored field-for-field by the Payload collections and
 * globals in payload/ (see payload/transform.ts), so the defaults here and the
 * CMS snapshot in ./cms/ have the same shape.
 *
 * Text conventions:
 * - Anything wrapped in [square brackets] is a client placeholder. It renders
 *   highlighted in the UI (see components/site/rich-text.tsx) and is excluded
 *   from structured data.
 */

export type ServiceId =
  | "roofing"
  | "siding"
  | "gutters"
  | "storm-damage-restoration"
  /** Supporting service, brief v2 (Dec 2026) */
  | "interior-restoration"

export type ImageKey =
  | "hero"
  | "roofing"
  | "roofReplacement"
  | "roofRepair"
  | "flatRoofing"
  | "siding"
  | "gutters"
  | "storm"
  | "about"
  | "contact"
  | "evening"
  | "estate"
  | "stormDamage"
  | "gutterDetail"
  | "gutterHome"
  | "sidingVinyl"
  | "sidingFiberCement"
  | "flatParapet"
  | "sidingWood"
  | "sidingMetal"
  | "sidingStone"
  | "interior"
  | "homeRoofing"
  | "homeSiding"
  | "sidingHero"
  | "sidingInstall"
  | "sidingRepair"
  | "projectsHero"
  | "gutterGuard"
  | "roofRepairWork"
  | "guttersHero"
  | "gutterSeamless"
  | "fascia"
  | "soffit"
  | "interiorRoom"
  | "ceilingRepair"
  | "painting"
  | "flooring"
  | "trimCarpentry"

/** A photo slot name (lib/content/images.ts) or a photo chosen in the CMS */
export type ImageRef = ImageKey | ImageAsset

export type ImageAsset = {
  src: string
  alt: string
  width: number
  height: number
  /** True for temporary stock. Replace with the client's own project photos. */
  placeholder?: boolean
}

export type Seo = {
  title: string
  description: string
}

export type Faq = {
  question: string
  answer: string
  /** Answer still waiting on the client. Rendered, but kept out of FAQ schema. */
  pending?: boolean
}

export type Point = {
  title: string
  text: string
}

export type ContentSection = {
  /** In-page anchor id (brief v3, e.g. "shingle-roofing"); the section gets a quick link */
  anchor?: string
  /** Roofing only: the roof type its estimate button pre-selects (a ROOF_OPTIONS value) */
  roofType?: string
  heading: string
  body: string[]
  points?: Point[]
  /** Optional photograph shown with the section */
  image?: ImageRef
}

export type ServicePage = {
  /** URL path without leading slash, e.g. "roofing" or "roofing/roof-replacement" */
  path: string
  serviceId: ServiceId
  /** Short name used in nav, breadcrumbs and route stops */
  name: string
  seo: Seo
  /** Short description for service cards (e.g. on the Roofing hub) */
  cardSummary?: string
  hero: {
    heading: string
    intro: string
    image: ImageRef
  }
  /** 3 to 5 short scope items shown as tags in the hero */
  stops: string[]
  /** Visible label before the hero tags, e.g. "Pitched-roof replacement includes:" */
  stopsLabel?: string
  sections: ContentSection[]
  /** Options and materials, shown as a numbered spec list */
  materials?: {
    eyebrow?: string
    heading: string
    intro: string
    items: Point[]
  }
  /** What the homeowner gets out of it, specific to this service */
  benefits?: Point[]
  /**
   * Side-by-side options with equal emphasis (e.g. siding materials, flat
   * roof systems): photo, description and key points for each
   */
  options?: {
    eyebrow: string
    heading: string
    intro: string
    items: {
      title: string
      text: string
      image?: ImageRef
      points?: string[]
    }[]
    /** Short closing note under the cards */
    note?: string
  }
  /** Property types served, shown beside the options and materials */
  applications?: {
    residential: string[]
    commercial: string[]
    note?: string
    /** Column labels, default ["Residential", "Commercial"] */
    labels?: [string, string]
  }
  /** What Alderline does differently on this kind of job */
  difference?: Point[]
  process?: Point[]
  faqs: Faq[]
  /** FAQ section heading, when it should differ from the default */
  faqTitle?: string
  /** Closing band copy, when it should differ from the default */
  cta?: { title: string; text: string }
  /** Process section heading, when it should differ from the default */
  processHeading?: { title: string; lead?: string }
  /** Storm Damage & Restoration only: the extra sections of that page */
  storm?: StormSections
  /**
   * Sales-page blocks (roof replacement first). Each renders only when set.
   * Wording must come from what the client has confirmed; leave a field out
   * rather than describe a practice they have not confirmed.
   */
  sales?: SalesSections
}

/** Blocks that turn a service page into a sales page (client request 3, Nov 2026) */
export type SalesSections = {
  /** A real project result shown near the top. Hidden if the project is missing. */
  proof?: {
    eyebrow: string
    heading: string
    lead: string
    /** Slug of a project in projects.ts with a before/after pair */
    projectSlug: string
  }
  /** What the customer receives */
  deliverables?: {
    eyebrow: string
    heading: string
    lead?: string
    items: Point[]
  }
  /** How the property is protected and cleaned up */
  protection?: {
    heading: string
    body: string[]
    /** Specific measures, only as confirmed by the client */
    items?: string[]
  }
  /** How surprises found mid-job (e.g. rotten decking) are handled */
  unexpected?: {
    heading: string
    body: string[]
    /** The client's pricing/approval policy, verbatim once supplied */
    policy?: string
  }
}

/** Sections specific to the Storm Damage & Restoration page */
export type StormSections = {
  damageTypes: { heading: string; lead: string; items: Point[] }
  assessment: {
    heading: string
    body: string
    items: Point[]
    /** Honest limit of a visual assessment */
    note: string
  }
  documentation: {
    heading: string
    body: string
    items: Point[]
    /** Who decides coverage. Shown apart from Alderline's own services. */
    decisions: Point
  }
  afterStorm: { heading: string; steps: Point[] }
  repairOrReplace: { heading: string; body: string }
}

export type TownSlug =
  | "chicago-il"
  | "park-ridge-il"
  | "des-plaines-il"
  | "skokie-il"
  | "norridge-il"
  // Brief v2 (Dec 2026): five more approved markets
  | "niles-il"
  | "glenview-il"
  | "mount-prospect-il"
  | "arlington-heights-il"
  | "elmhurst-il"

export type TownPage = {
  slug: TownSlug
  name: string
  seo: Seo
  /** Hero photograph. Swap for a real local project photo when one exists. */
  image: ImageRef
  /** H1, aimed at "Roofing, Siding & Gutters in [Town], IL" searches */
  heading: string
  intro: string[]
  /** Chicago only: the north and northwest side neighborhoods covered */
  neighborhoods?: string[]
  housing: {
    heading: string
    body: string[]
    issues: Point[]
  }
  weather: {
    heading: string
    body: string[]
  }
  permits: {
    heading: string
    body: string[]
  }
  /** One town-specific sentence per core service */
  serviceNotes: Partial<Record<ServiceId, string>>
  faqs: Faq[]
  nearby: TownSlug[]
}

export type BeforeAfter = {
  before: ImageAsset
  after: ImageAsset
  caption?: string
  /** Badge text, default ["Before", "After"]. Use e.g. ["Tear-off", "Finished"] when the first photo is mid-project. */
  labels?: [string, string]
}

/**
 * A completed project. Add one object to `projects` in projects.ts and it
 * appears on /projects, gets its own page, and is linked from its service and
 * town pages automatically.
 */
export type Project = {
  slug: string
  title: string
  /** Only when confirmed by the client. Without it the project is not tied to a town page. */
  town?: TownSlug
  service: ServiceId
  /** Month and year, e.g. "June 2026". Only when confirmed by the client. */
  completed?: string
  /** Residential or commercial, when known */
  propertyType?: "Residential" | "Commercial"
  summary: string
  /** Original condition: the verified issue or customer objective (brief v2) */
  condition?: string
  description: string[]
  cover: ImageAsset
  /** What was done, e.g. "Full tear-off", "Ice and water shield" */
  scope: string[]
  /** Products used, e.g. "Architectural asphalt shingles" */
  materials?: string[]
  beforeAfter?: BeforeAfter[]
  gallery: ImageAsset[]
  /** How long the job took on site, e.g. "2 days". Only when confirmed by the client. */
  duration?: string
  /** What made the job difficult and how it was handled. Only as described by the client. */
  challenges?: Point[]
  /** Documented outcome (brief v2) */
  result?: string
  /** Shown on the home page */
  featured?: boolean
}

/** A person on the About page. Never describe anyone as an owner unless the client says so. */
export type TeamMember = {
  name: string
  role: string
  /** Two or three sentences, in the client's own words */
  bio?: string
  photo?: ImageAsset
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string }

export type Article = {
  slug: string
  title: string
  seo: Seo
  /** One-sentence summary for cards and the article header */
  excerpt: string
  image: ImageRef
  published: string
  updated?: string
  readingMinutes: number
  topic:
    | "Roofing"
    | "Flat Roofing"
    | "Siding"
    | "Gutters"
    | "Storm Damage"
    | "Exterior Maintenance"
  body: ArticleBlock[]
  /** Internal links shown after the article */
  related: { name: string; href: string }[]
}

/** A real customer review, copied with permission (e.g. from Google). Never invent one. */
export type Review = {
  /** First name and last initial, as the customer signs it */
  name: string
  /** Only if the customer's town is known; Google reviews usually don't say */
  town?: TownSlug
  rating: number
  text: string
  date: string
  service?: ServiceId
  source?: "Google" | "Direct"
  /** Link to the original review (e.g. the Google review), when available */
  url?: string
  published: boolean
}
