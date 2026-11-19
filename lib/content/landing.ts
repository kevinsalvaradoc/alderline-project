import type { ROOF_OPTIONS, SERVICE_OPTIONS } from "@/lib/leads/validate"
import type { ImageRef, Seo } from "./types"
import cms_landingPages from "./cms/landing.json"

/**
 * Google Ads landing pages (/lp/[slug]). Noindex, kept out of the sitemap,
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

export const landingPagesDefaults: LandingPage[] = [
  {
    slug: "roof-replacement",
    seo: {
      title: "Shingle Roof Replacement in Chicago | Alderline Exteriors",
      description:
        "Shingle roof replacement in Chicago and nearby suburbs: tear-off to the deck, a complete roof system and a written estimate before work begins.",
    },
    servicePath: "roofing/roof-replacement",
    formPreset: { service: "Roofing", roofType: "Roof Replacement" },
    hero: {
      eyebrow: "Roof replacement in Chicago & suburbs",
      lines: ["Replace your roof", "once, and properly."],
      intro:
        "Alderline Exteriors replaces shingle roofs across Chicago's north and northwest side and the nearby suburbs. You get the findings, the scope and the price in writing before any work begins.",
      image: "hero",
      points: [
        "Inspection with photos",
        "Written estimate first",
        "Tear-off to the deck",
        "Permits taken care of",
        "Cleanup and final walkthrough",
      ],
    },
    form: {
      heading: "Request your roof estimate.",
      text: "Tell us where the property is and how to reach you. We'll follow up to set a time for the inspection.",
    },
    faqCount: 5,
    closing: {
      heading: "Ready to talk about your roof?",
      text: "Request an estimate or call us. We'll inspect the roof, explain what we find and put the recommended scope in writing.",
    },
  },
]

export const landingPages: LandingPage[] =
  (cms_landingPages as unknown as LandingPage[] | null) ?? landingPagesDefaults

export const getLandingPage = (slug: string) =>
  landingPages.find((p) => p.slug === slug)
