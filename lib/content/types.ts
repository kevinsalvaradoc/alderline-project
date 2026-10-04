/**
 * Content types. Shaped like the planned Sanity schema (brief section 6) so the
 * local data in this folder can be swapped for GROQ queries without touching
 * components.
 *
 * Text conventions:
 * - Anything wrapped in [square brackets] is a client placeholder. It renders
 *   highlighted in the UI (see components/site/rich-text.tsx) and is excluded
 *   from structured data.
 */

export type ServiceId =
  "roofing" | "siding" | "gutters" | "storm-damage-restoration"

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
  heading: string
  body: string[]
  points?: Point[]
}

export type ServicePage = {
  /** URL path without leading slash, e.g. "roofing" or "roofing/roof-replacement" */
  path: string
  serviceId: ServiceId
  /** Short name used in nav, breadcrumbs and route stops */
  name: string
  seo: Seo
  hero: {
    heading: string
    intro: string
    image: ImageKey
  }
  /** 3 to 5 short scope items shown as stops on the page's line */
  stops: string[]
  sections: ContentSection[]
  process?: Point[]
  faqs: Faq[]
}

export type TownSlug =
  | "chicago-il"
  | "park-ridge-il"
  | "des-plaines-il"
  | "skokie-il"
  | "norridge-il"

export type TownPage = {
  slug: TownSlug
  name: string
  seo: Seo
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
  serviceNotes: Record<ServiceId, string>
  faqs: Faq[]
  nearby: TownSlug[]
}

export type Project = {
  slug: string
  title: string
  town: TownSlug
  service: ServiceId
  completed: string
  summary: string
  description: string[]
  photos: ImageAsset[]
  /** Example project for the preview only. Never shown on production. */
  sample?: boolean
}

export type Review = {
  name: string
  town: TownSlug
  rating: number
  text: string
  date: string
  published: boolean
}
