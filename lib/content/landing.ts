import type { ROOF_OPTIONS, SERVICE_OPTIONS } from "@/lib/leads/validate"
import type { ImageRef, Seo } from "./types"
import cms_landingPages from "./cms/landing.json"

/**
 * Ad landing pages (/estimate/[slug]; old /lp/ links redirect). Noindex, kept out of the sitemap,
 * with no navigation out. The proof, deliverables, protection, process and
 * FAQs come from the matching service page (`servicePath`), so a fact is only
 * ever written once. Becomes the Payload `landing-pages` collection.
 */
export type LandingPage = {
  slug: string
  seo: Seo
  /** Service page this ad group sells; its sales blocks, process and FAQs are reused */
  servicePath: string
  /** Fixed on the form, so the visitor isn't asked again */
  formPreset: {
    service: (typeof SERVICE_OPTIONS)[number]
    roofType?: (typeof ROOF_OPTIONS)[number]
  }
  hero: {
    eyebrow: string
    /** One line of the H1 each */
    lines: string[]
    intro: string
    image: ImageRef
    /** Short confirmed facts, shown as ticks under the intro */
    points: string[]
  }
  form: { heading: string; text: string }
  /** How many of the service page's FAQs to show */
  faqCount: number
  closing: { heading: string; text: string }
}

const trustPoints = [
  "Our installation crews include tradespeople with 20+ years of industry experience.",
  "Written estimates",
  "English & Spanish",
]
const form = {
  heading: "Request a Free Estimate",
  text: "Tell us about the property and how to reach you. We’ll contact you to discuss your project.",
}
const closing = {
  heading: "Planning an exterior project?",
  text: "Get a clear estimate from our local team.",
}

/** Brief v2 (Dec 2026): /estimate/roofing, /estimate/siding, /estimate/gutters */
export const landingPagesDefaults: LandingPage[] = [
  {
    slug: "roofing",
    seo: {
      title: "Roof Estimate in Chicago & Suburbs | Alderline Exteriors",
      description:
        "Planning a roof replacement or dealing with visible damage? Request a free estimate from Alderline Exteriors in Chicago and the surrounding suburbs.",
    },
    servicePath: "roofing",
    formPreset: { service: "Roofing" },
    hero: {
      eyebrow: "Roofing in Chicago & suburbs",
      lines: ["Need a New Roof?", "Get a Clear Estimate."],
      intro:
        "Planning a roof replacement or dealing with visible damage? Our local team can assess the property and explain the next steps.",
      image: "roofReplacement",
      points: trustPoints,
    },
    form,
    faqCount: 4,
    closing,
  },
  {
    slug: "siding",
    seo: {
      title: "Siding Estimate in Chicago & Suburbs | Alderline Exteriors",
      description:
        "Planning new siding or replacing damaged siding? Request a free written estimate from Alderline Exteriors in Chicago and the surrounding suburbs.",
    },
    servicePath: "siding",
    formPreset: { service: "Siding" },
    hero: {
      eyebrow: "Siding in Chicago & suburbs",
      lines: ["Refresh and Protect", "Your Exterior."],
      intro:
        "Planning new siding or replacing damaged siding? We can review your options and prepare a written estimate.",
      image: "siding",
      points: trustPoints,
    },
    form,
    faqCount: 4,
    closing,
  },
  {
    slug: "gutters",
    seo: {
      title: "Gutter Estimate in Chicago & Suburbs | Alderline Exteriors",
      description:
        "Replace aging gutters and downspouts with a layout suited to your property. Request a free estimate from Alderline Exteriors.",
    },
    servicePath: "gutters",
    formPreset: { service: "Gutters" },
    hero: {
      eyebrow: "Gutters in Chicago & suburbs",
      lines: ["Better Drainage Starts", "with the Right Gutters."],
      intro:
        "Replace aging gutters and downspouts with a layout suited to your property. Request an estimate from our local team.",
      image: "gutters",
      points: trustPoints,
    },
    form,
    faqCount: 4,
    closing,
  },
]

export const landingPages: LandingPage[] =
  (cms_landingPages as unknown as LandingPage[] | null) ?? landingPagesDefaults

export const getLandingPage = (slug: string) =>
  landingPages.find((p) => p.slug === slug)
