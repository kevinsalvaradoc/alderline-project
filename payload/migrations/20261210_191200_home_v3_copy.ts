import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import { contentSeeded } from "../migration-helpers"

import { Home, SiteSettings } from "@/payload/globals"
import { fromCms, toCms } from "@/payload/transform"

/*
 * Brief v3 (10 Dec 2026), data only, after 20261210_191129_home_v3 (schema).
 * 1. Home copy: each field is replaced only while it still equals the v2
 *    default; fields that are new in v3 are filled only while empty. Edits
 *    made in /admin are kept.
 * 2. Site settings trust strip: replaced only while it is the v2 default.
 * skipPublish: never triggers the Vercel deploy hook.
 */
type Data = Record<string, unknown>
const OLD_HOME: Data = {
 "services": {
  "eyebrow": "Our expertise",
  "heading": "Built around your property.",
  "lead": "Roofing, siding and gutter repairs and replacements, planned around the building and explained in a written estimate."
 },
 "standard": {
  "eyebrow": "Why Alderline",
  "heading": "Experienced hands. A clear approach.",
  "lead": "Our team includes skilled tradespeople with over 20 years of hands-on industry experience. We bring experienced craftsmanship, attention to detail and a professional approach to every project. Service is available in English and Spanish."
 },
 "projects": {
  "eyebrow": "Real work. Real results.",
  "heading": "Selected projects",
  "lead": "See our roofing, siding and gutter projects."
 },
 "areas": {
  "eyebrow": "Service areas",
  "heading": "Serving Chicago and the surrounding suburbs.",
  "lead": "Serving Chicago and the surrounding north, northwest and near-west suburbs."
 }
}
const NEW_HOME: Data = {
 "services": {
  "eyebrow": "Our services",
  "heading": "Complete Exterior Solutions.",
  "lead": "Repairs and replacements that protect, restore and improve your property.",
  "cards": [
   {
    "title": "Roofing",
    "text": "Shingle and flat roof repair and replacement.",
    "href": "/roofing",
    "image": "roofing"
   },
   {
    "title": "Siding",
    "text": "Siding repair and replacement.",
    "href": "/siding",
    "image": "siding"
   },
   {
    "title": "Gutters",
    "text": "Seamless gutters and downspouts.",
    "href": "/gutters",
    "image": "gutters"
   }
  ]
 },
 "interior": {
  "heading": "Interior Restoration",
  "text": "Repair ceilings, walls and finishes affected by exterior water intrusion.",
  "href": "/interior-restoration",
  "image": "interior"
 },
 "standard": {
  "eyebrow": "Why Alderline",
  "heading": "The Alderline Difference.",
  "lead": "Our team includes skilled tradespeople with over 20 years of hands-on industry experience. We bring experienced craftsmanship, attention to detail and clear communication to each project.",
  "points": [
   {
    "title": "Quality Workmanship",
    "text": "Careful, detail-oriented work on every project."
   },
   {
    "title": "Durable Materials",
    "text": "Materials suited to the property and to Chicago weather."
   },
   {
    "title": "Dependable Service",
    "text": "Clear communication and honest recommendations."
   }
  ]
 },
 "projects": {
  "eyebrow": "Featured projects",
  "heading": "Our Recent Work.",
  "lead": "See our roofing, siding and gutter work."
 },
 "areas": {
  "eyebrow": "Service areas",
  "heading": "Serving Chicago and the surrounding suburbs.",
  "lead": "Find your community, or contact us to confirm availability for your property.",
  "languages": "English and Spanish service available."
 },
 "faqs": [
  {
   "question": "Do you offer free estimates?",
   "answer": "We offer free estimates and initial inspections for eligible projects throughout Chicago and the surrounding suburbs. Appointment availability depends on location, project scope and our seasonal schedule. Any applicable charge is disclosed and agreed before scheduling."
  },
  {
   "question": "Do you offer a warranty?",
   "answer": "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Applicable manufacturer warranties and workmanship coverage are outlined in your project agreement."
  },
  {
   "question": "What payment methods do you accept?",
   "answer": "We accept cash, checks, Zelle, credit cards and ACH bank transfers. Any applicable payment fees are disclosed before payment."
  }
 ]
}
const OLD_TRUST = [
 {
  "icon": "pin",
  "label": "Locally owned"
 },
 {
  "icon": "doc",
  "label": "Written estimates"
 },
 {
  "icon": "talk",
  "label": "English & Spanish"
 }
]
const NEW_TRUST = [
 {
  "icon": "craft",
  "label": "Experienced tradespeople (20+ years)"
 },
 {
  "icon": "shield",
  "label": "Written workmanship warranty"
 },
 {
  "icon": "pin",
  "label": "Locally owned"
 }
]

const strip = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(strip) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Data).filter(([k, x]) => k !== "id" && x !== null && x !== undefined && x !== "").map(([k, x]) => [k, strip(x)]))
    : v
const same = (a: unknown, b: unknown) => JSON.stringify(strip(a)) === JSON.stringify(strip(b))
const empty = (v: unknown) => v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0)
const noMedia = async () => null

/** New value for one field: replace an untouched old default, fill a new empty field, keep anything else. */
function merge(cur: unknown, old: unknown, next: unknown): unknown {
  if (old === undefined) return empty(cur) ? next : cur
  if (next && typeof next === "object" && !Array.isArray(next) && old && typeof old === "object") {
    const c = (cur ?? {}) as Data
    const out: Data = { ...c }
    for (const [k, v] of Object.entries(next as Data)) out[k] = merge(c[k], (old as Data)[k], v)
    return out
  }
  return same(cur, old) ? next : cur
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const homeDoc = await payload.findGlobal({ slug: "home", depth: 0, overrideAccess: true, req })
  const home = fromCms(Home.fields, homeDoc as unknown as Data)
  const patch: Data = {}
  for (const [k, v] of Object.entries(NEW_HOME)) {
    const merged = merge(home[k], OLD_HOME[k], v)
    if (!same(merged, home[k])) patch[k] = merged
  }
  if (Object.keys(patch).length) {
    const data = await toCms(Home.fields, { ...home, ...patch }, noMedia)
    const only = Object.fromEntries(Object.keys(patch).map((k) => [k, data[k]]))
    await payload.updateGlobal({ slug: "home", data: only as never, overrideAccess: true, context: { skipPublish: true }, req })
    payload.logger.info(`[home_v3_copy] home: ${Object.keys(patch).join(", ")}`)
  }

  const siteDoc = await payload.findGlobal({ slug: "site-settings", depth: 0, overrideAccess: true, req })
  const settings = fromCms(SiteSettings.fields, siteDoc as unknown as Data)
  if (same(settings.trustPoints, OLD_TRUST)) {
    const data = await toCms(SiteSettings.fields, { ...settings, trustPoints: NEW_TRUST }, noMedia)
    await payload.updateGlobal({ slug: "site-settings", data: { trustPoints: data.trustPoints } as never, overrideAccess: true, context: { skipPublish: true }, req })
    payload.logger.info("[home_v3_copy] site-settings: trustPoints")
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Copy changes are not reverted automatically.
}
