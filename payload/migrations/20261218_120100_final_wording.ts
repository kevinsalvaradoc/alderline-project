import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"

import { contentSeeded } from "../migration-helpers"
import { collectionSources, globalSources } from "@/payload/registry"

/*
 * Final revisions (Kevin's brief, 17 Dec 2026), data only:
 * 1. Wording: the new workmanship-warranty sentence, installation-crew
 *    experience wording, and "interior restoration" in place of the older
 *    "storm restoration" service wording. Exact-text replacement of the old
 *    sentences only, so anything rewritten in /admin is left alone.
 * 2. Service Areas list: the retired "Storm Damage & Restoration" entry
 *    becomes Interior Restoration; the About capability list drops it.
 * 3. Home reviews heading and lead (replaced only while untouched).
 * skipPublish: never triggers the Vercel deploy hook.
 */
type Data = Record<string, unknown>
const MAP: [string, string][] = [
 [
  "Applicable manufacturer warranties and workmanship coverage are outlined in your project agreement.",
  "Warranty duration, coverage, exclusions and any applicable manufacturer warranties are outlined in the project agreement."
 ],
 [
  "Our team includes skilled tradespeople with over 20 years of hands-on industry experience.",
  "Our installation crews include skilled tradespeople with over 20 years of hands-on industry experience."
 ],
 [
  "Our team includes tradespeople with 20+ years of industry experience.",
  "Our installation crews include tradespeople with 20+ years of industry experience."
 ],
 [
  "Experienced tradespeople (20+ years)",
  "Installation crews with 20+ years of experience"
 ],
 [
  "roofing, siding, gutters, storm restoration, and exterior maintenance",
  "roofing, siding, gutters, interior restoration and exterior maintenance"
 ],
 [
  "roofing, siding, gutters, and storm restoration",
  "roofing, siding, gutters and interior restoration"
 ],
 [
  "Roofing, siding, gutters and storm damage restoration",
  "Roofing, siding, gutters and interior restoration"
 ],
 [
  "roofing, siding, gutters and storm restoration",
  "roofing, siding, gutters and interior restoration"
 ],
 [
  "Roofing, siding, gutters and storm restoration",
  "Roofing, siding, gutters and interior restoration"
 ],
 [
  "Roofing, siding and gutters, plus storm restoration.",
  "Roofing, siding and gutters, plus interior restoration."
 ]
]
const OLD_STORM_ITEM = { name: "Storm Damage & Restoration", href: "/resources/what-to-do-after-hail-or-wind-damage" }
const INTERIOR_ITEM = { name: "Interior Restoration", href: "/interior-restoration", text: "Repairs to ceilings, walls and finishes damaged by exterior water intrusion." }
const OLD_REVIEWS = { eyebrow: "What our clients say", heading: "Trusted by property owners across Chicago." }
const NEW_REVIEWS = { eyebrow: "Customer experiences", heading: "What Our Customers Say.", lead: "See what our customers have to say about their experience working with Alderline Exteriors." }

const replaceText = (v: unknown): unknown => {
  if (typeof v === "string") return MAP.reduce((s, [a, b]) => s.split(a).join(b), v)
  if (Array.isArray(v)) return v.map(replaceText)
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Data).map(([k, x]) => [k, replaceText(x)]))
  return v
}

/** List items: the storm service entry becomes Interior Restoration, or is dropped where Interior is already listed */
const fixLists = (v: unknown): unknown => {
  if (Array.isArray(v)) {
    const isStorm = (x: unknown) => !!x && typeof x === "object" && (x as Data).href === OLD_STORM_ITEM.href && /storm/i.test(String((x as Data).name ?? ""))
    if (!v.some(isStorm)) return v.map(fixLists)
    const hasInterior = v.some((x) => !!x && typeof x === "object" && (x as Data).href === "/interior-restoration")
    return v.flatMap((x) => {
      if (!isStorm(x)) return [fixLists(x)]
      if (hasInterior) return []
      const keep: Data = { ...(x as Data), name: INTERIOR_ITEM.name, href: INTERIOR_ITEM.href }
      if ("text" in (x as Data)) keep.text = INTERIOR_ITEM.text
      return [keep]
    })
  }
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Data).map(([k, x]) => [k, fixLists(x)]))
  return v
}

const SKIP = new Set(["id", "createdAt", "updatedAt", "globalType", "_status"])

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const ctx = { skipPublish: true }
  const next = (v: unknown) => fixLists(replaceText(v))

  // Customer reviews are quoted word for word and are never rewritten
  for (const { slug } of collectionSources.filter((c) => c.slug !== "reviews")) {
    const { docs } = await payload.find({ collection: slug, depth: 0, limit: 1000, pagination: false, overrideAccess: true, req })
    for (const doc of docs as unknown as Data[]) {
      const patch: Data = {}
      for (const [k, v] of Object.entries(doc)) {
        if (SKIP.has(k)) continue
        const n = next(v)
        if (JSON.stringify(n) !== JSON.stringify(v)) patch[k] = n
      }
      if (Object.keys(patch).length) {
        await payload.update({ collection: slug, id: doc.id as number, data: patch as never, depth: 0, overrideAccess: true, context: ctx, req })
        payload.logger.info(`[final_wording] ${slug} ${String(doc.slug ?? doc.path ?? doc.id)} (${Object.keys(patch).join(", ")})`)
      }
    }
  }
  for (const { slug } of globalSources) {
    const doc = (await payload.findGlobal({ slug, depth: 0, overrideAccess: true, req })) as unknown as Data
    const patch: Data = {}
    for (const [k, v] of Object.entries(doc)) {
      if (SKIP.has(k)) continue
      let n = next(v)
      if (slug === "home" && k === "reviews") {
        const r = { ...((n ?? {}) as Data) }
        if (r.eyebrow === OLD_REVIEWS.eyebrow) r.eyebrow = NEW_REVIEWS.eyebrow
        if (r.heading === OLD_REVIEWS.heading) r.heading = NEW_REVIEWS.heading
        if (!r.lead) r.lead = NEW_REVIEWS.lead
        n = r
      }
      if (JSON.stringify(n) !== JSON.stringify(v)) patch[k] = n
    }
    if (Object.keys(patch).length) {
      await payload.updateGlobal({ slug, data: patch as never, depth: 0, overrideAccess: true, context: ctx, req })
      payload.logger.info(`[final_wording] ${slug} (${Object.keys(patch).join(", ")})`)
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content changes are not reverted automatically (restore the pre-deploy backup if needed).
}
