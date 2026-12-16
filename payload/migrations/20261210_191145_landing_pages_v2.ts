import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import { contentSeeded } from "../migration-helpers"
import path from "node:path"

import { LandingPages } from "@/payload/collections/content"
import { fromCms, toCms, type MediaResolver } from "@/payload/transform"

/*
 * Brief v2 (Dec 2026), data only: the three ad landing pages at
 * /estimate/roofing, /estimate/siding and /estimate/gutters.
 * The earlier /lp/roof-replacement page becomes /estimate/roofing only while
 * it still holds its original default (an edited page is left alone; the old
 * URL redirects in next.config.ts). Missing pages are created. Photos are
 * matched by filename in the media library. skipPublish: no deploy hook.
 */
type Data = Record<string, unknown>
const OLD: Data[] = [
 {
  "slug": "roof-replacement",
  "seo": {
   "title": "Shingle Roof Replacement in Chicago | Alderline Exteriors",
   "description": "Shingle roof replacement in Chicago and nearby suburbs: tear-off to the deck, a complete roof system and a written estimate before work begins."
  },
  "servicePath": "roofing/roof-replacement",
  "formPreset": {
   "service": "Roofing",
   "roofType": "Roof Replacement"
  },
  "hero": {
   "eyebrow": "Roof replacement in Chicago & suburbs",
   "lines": [
    "Replace your roof",
    "once, and properly."
   ],
   "intro": "Alderline Exteriors replaces shingle roofs across Chicago's north and northwest side and the nearby suburbs. You get the findings, the scope and the price in writing before any work begins.",
   "image": {
    "src": "/images/work/shingle-roof-ridge-sunset.jpg",
    "alt": "New charcoal asphalt shingle roof seen along the ridge at sunset, with neighboring homes and yards below",
    "width": 1600,
    "height": 1200
   },
   "points": [
    "Inspection with photos",
    "Written estimate first",
    "Tear-off to the deck",
    "Permits taken care of",
    "Cleanup and final walkthrough"
   ]
  },
  "form": {
   "heading": "Request your roof estimate.",
   "text": "Tell us where the property is and how to reach you. We'll follow up to set a time for the inspection."
  },
  "faqCount": 5,
  "closing": {
   "heading": "Ready to talk about your roof?",
   "text": "Request an estimate or call us. We'll inspect the roof, explain what we find and put the recommended scope in writing."
  }
 }
]
const NEW: Data[] = [
 {
  "slug": "roofing",
  "seo": {
   "title": "Roof Estimate in Chicago & Suburbs | Alderline Exteriors",
   "description": "Planning a roof replacement or dealing with visible damage? Request a free estimate from Alderline Exteriors in Chicago and the surrounding suburbs."
  },
  "servicePath": "roofing",
  "formPreset": {
   "service": "Roofing"
  },
  "hero": {
   "eyebrow": "Roofing in Chicago & suburbs",
   "lines": [
    "Need a New Roof?",
    "Get a Clear Estimate."
   ],
   "intro": "Planning a roof replacement or dealing with visible damage? Our local team can assess the property and explain the next steps.",
   "image": {
    "src": "/images/work/roof-replacement-finished-shingles.jpg",
    "alt": "The same roof finished with new gray asphalt shingles, ridge cap and roof vents",
    "width": 1600,
    "height": 1200
   },
   "points": [
    "Our team includes tradespeople with 20+ years of industry experience.",
    "Written estimates",
    "English & Spanish"
   ]
  },
  "form": {
   "heading": "Request a Free Estimate",
   "text": "Tell us about the property and how to reach you. We’ll contact you to discuss your project."
  },
  "faqCount": 4,
  "closing": {
   "heading": "Planning an exterior project?",
   "text": "Get a clear estimate from our local team."
  }
 },
 {
  "slug": "siding",
  "seo": {
   "title": "Siding Estimate in Chicago & Suburbs | Alderline Exteriors",
   "description": "Planning new siding or replacing damaged siding? Request a free written estimate from Alderline Exteriors in Chicago and the surrounding suburbs."
  },
  "servicePath": "siding",
  "formPreset": {
   "service": "Siding"
  },
  "hero": {
   "eyebrow": "Siding in Chicago & suburbs",
   "lines": [
    "Refresh and Protect",
    "Your Exterior."
   ],
   "intro": "Planning new siding or replacing damaged siding? We can review your options and prepare a written estimate.",
   "image": {
    "src": "/images/work/sage-vinyl-siding-two-story-home.jpg",
    "alt": "Two-story home finished in sage green vinyl siding with white window trim, gutters and downspouts",
    "width": 1600,
    "height": 1200
   },
   "points": [
    "Our team includes tradespeople with 20+ years of industry experience.",
    "Written estimates",
    "English & Spanish"
   ]
  },
  "form": {
   "heading": "Request a Free Estimate",
   "text": "Tell us about the property and how to reach you. We’ll contact you to discuss your project."
  },
  "faqCount": 4,
  "closing": {
   "heading": "Planning an exterior project?",
   "text": "Get a clear estimate from our local team."
  }
 },
 {
  "slug": "gutters",
  "seo": {
   "title": "Gutter Estimate in Chicago & Suburbs | Alderline Exteriors",
   "description": "Replace aging gutters and downspouts with a layout suited to your property. Request a free estimate from Alderline Exteriors."
  },
  "servicePath": "gutters",
  "formPreset": {
   "service": "Gutters"
  },
  "hero": {
   "eyebrow": "Gutters in Chicago & suburbs",
   "lines": [
    "Better Drainage Starts",
    "with the Right Gutters."
   ],
   "intro": "Replace aging gutters and downspouts with a layout suited to your property. Request an estimate from our local team.",
   "image": {
    "src": "/images/photos/seamless-gutter-downspout-modern-exterior.jpg",
    "alt": "Dark seamless gutter and downspout running along the roof edge and fascia of a modern home with wood and charcoal siding",
    "width": 2400,
    "height": 1600,
    "placeholder": true
   },
   "points": [
    "Our team includes tradespeople with 20+ years of industry experience.",
    "Written estimates",
    "English & Spanish"
   ]
  },
  "form": {
   "heading": "Request a Free Estimate",
   "text": "Tell us about the property and how to reach you. We’ll contact you to discuss your project."
  },
  "faqCount": 4,
  "closing": {
   "heading": "Planning an exterior project?",
   "text": "Get a clear estimate from our local team."
  }
 }
]

const strip = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(strip) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Data).filter(([k, x]) => k !== "id" && x !== null && x !== undefined && !(Array.isArray(x) && x.length === 0)).map(([k, x]) => [k, k === "src" && typeof x === "string" ? path.basename(x) : strip(x)]))
    : v
const same = (a: unknown, b: unknown) => JSON.stringify(strip(a)) === JSON.stringify(strip(b))

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const context = { skipPublish: true }
  const media: MediaResolver = async (ref) => {
    const src = typeof ref === "string" ? null : (ref as { src?: string })?.src
    if (!src) return null
    // Uploaded copies can carry a numeric suffix (rain.jpg -> rain-1.jpg)
    const base = path.basename(src)
    const ext = path.extname(base)
    const stem = base.slice(0, -ext.length)
    const found = await payload.find({ collection: "media", where: { filename: { like: stem } }, limit: 50, overrideAccess: true, req })
    const re = new RegExp(`^${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(-\\d+)?${ext.replace(".", "\\.")}$`)
    const docs = found.docs as { id: number; filename?: string }[]
    return (docs.find((d) => d.filename === base) ?? docs.find((d) => re.test(d.filename ?? "")))?.id ?? null
  }
  const find = async (slug: string) =>
    (await payload.find({ collection: "landing-pages", where: { slug: { equals: slug } }, limit: 1, depth: 1, overrideAccess: true, req })).docs[0]

  for (const page of NEW) {
    if (await find(page.slug as string)) continue
    const data = await toCms(LandingPages.fields, page, media)
    const legacy = page.slug === "roofing" ? await find("roof-replacement") : undefined
    if (legacy && same(fromCms(LandingPages.fields, legacy as unknown as Data), OLD[0])) {
      // Clear the old roof subtype: the roofing page asks for any roofing work
      const preset = { ...(data.formPreset as Data), roofType: null }
      await payload.update({ collection: "landing-pages", id: legacy.id, data: { ...data, formPreset: preset } as never, overrideAccess: true, context, req })
      payload.logger.info("[landing_v2] roof-replacement -> roofing")
    } else {
      await payload.create({ collection: "landing-pages", data: data as never, overrideAccess: true, context, req })
      payload.logger.info(`[landing_v2] created ${page.slug}`)
    }
  }
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  for (const slug of ["siding", "gutters"])
    await payload.delete({ collection: "landing-pages", where: { slug: { equals: slug } }, overrideAccess: true, context: { skipPublish: true }, req })
}
