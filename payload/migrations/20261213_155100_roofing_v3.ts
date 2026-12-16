import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import { contentSeeded } from "../migration-helpers"
import path from "node:path"

import { Services } from "@/payload/collections/content"
import { SiteSettings } from "@/payload/globals"
import { collectionSources, globalSources } from "@/payload/registry"
import { fromCms, toCms, type MediaResolver } from "@/payload/transform"
import { imagesDefaults } from "@/lib/content/images"
import { servicePagesDefaults } from "@/lib/content/services"

/*
 * Brief v3 (10 Dec 2026), data only, after 20261210_191130_roofing_sections (schema):
 * 1. /roofing becomes the one roofing page: each field is replaced only while
 *    it still equals the v2 default (edits made in /admin are kept); blocks the
 *    v3 page no longer uses are cleared only while untouched.
 * 2. Storm Damage & Restoration leaves the core services list.
 * 3. The retired pages (roof replacement, roof repair, flat roofing, storm
 *    damage) are deleted; next.config.ts redirects their URLs.
 * 4. Links to the retired pages are rewritten in every collection and global.
 * skipPublish: never triggers the Vercel deploy hook.
 */
type Data = Record<string, unknown>
const OLD_ROOFING: Data = {
 "seo": {
  "title": "Residential & Commercial Roofing in Chicago | Alderline",
  "description": "Residential and commercial roofing in Chicago: roof replacement, repairs, TPO, EPDM, modified bitumen and roof coatings from Alderline Exteriors."
 },
 "hero": {
  "heading": "Roofing Services in Chicago & the Surrounding Suburbs",
  "intro": "From a leaking roof to a full replacement, we help property owners understand the right solution for their building. Explore shingle roof replacement, roof repairs and flat roofing below.",
  "image": "roofing"
 },
 "stops": [
  "Inspection",
  "Repair",
  "Replacement",
  "Flat roofs",
  "Coatings"
 ],
 "sections": [
  {
   "heading": "Built for Chicago Weather",
   "body": [
    "Chicago roofs take repeated freeze-thaw cycles, heavy snow, strong wind and summer storms. Most roof problems start at the edges and transitions, not in the middle of a slope.",
    "On pitched residential roofs, ice dams can form at the eaves and push water under shingles, and wind tests every flashing joint at walls, chimneys and valleys. On commercial and residential flat roofs, drainage matters most: water needs to reach drains, scuppers or gutters, and the flashing at parapets, curbs and roof transitions has to stay watertight through each winter. We look at those details on every inspection."
   ]
  }
 ],
 "materials": {
  "heading": "Roofing Systems for Chicago Properties.",
  "intro": "Pitched roofs and flat roofs need different systems. We recommend one based on the building, its slope and how it drains. For more on low-slope systems, see {Flat Roofing}(/roofing/flat-roofing).",
  "items": [
   {
    "title": "Architectural asphalt shingles",
    "text": "For suitable pitched roofs: a dimensional, durable shingle and the standard for residential roofs in the Chicago area, available in a wide range of colors."
   },
   {
    "title": "TPO membrane roofing",
    "text": "For appropriate flat and low-slope applications: a single-ply membrane with heat-welded seams and a light-colored, reflective surface."
   },
   {
    "title": "EPDM membrane roofing",
    "text": "A single-ply synthetic rubber membrane for suitable flat and low-slope roofs, flexible through Chicago's temperature swings."
   },
   {
    "title": "Torch-down modified bitumen",
    "text": "A layered, asphalt-based flat roofing membrane, common on Chicago two-flats, garages and commercial roofs, and well suited to roofs with foot traffic."
   },
   {
    "title": "Roof painting & coatings",
    "text": "Roof painting and coating services for suitable roofs. Whether a coating is appropriate depends on the roof's material and condition, and we confirm that before recommending one."
   },
   {
    "title": "Roof protection details",
    "text": "Underlayment and ice protection on pitched roofs, flashing at every wall, curb and penetration, drainage on flat roofs, and ventilation where the roof assembly calls for it."
   }
  ]
 },
 "benefits": [
  {
   "title": "Proper installation against water intrusion",
   "text": "Flashing, edges, transitions and drainage are installed with the same care as the roofing material itself, because that is where water most often gets in."
  },
  {
   "title": "Honest repair-or-replace recommendations",
   "text": "We explain whether a repair makes sense or replacement is the more practical choice, and show you the photos behind the recommendation."
  },
  {
   "title": "Planned around the building",
   "text": "Each roofing system is chosen for the building's actual conditions, slope and drainage needs, not a one-size package."
  }
 ],
 "difference": [
  {
   "title": "Condition first",
   "text": "We take time to understand the roof's condition before recommending any work."
  },
  {
   "title": "Clear findings and documentation",
   "text": "You see what we saw, with photos and plain-language findings from the inspection."
  },
  {
   "title": "Written estimates",
   "text": "A written estimate explains the proposed scope, materials and project details before work begins."
  },
  {
   "title": "Details and coordination",
   "text": "Installation coordinated with the gutters and siding where they meet the roof."
  }
 ],
 "process": [
  {
   "title": "Initial Consultation",
   "text": "We discuss the property, the roofing concerns you are seeing, and the work you are considering."
  },
  {
   "title": "Inspection & Assessment",
   "text": "We inspect accessible roof areas, flashing, drainage and other relevant details, and photograph what we find."
  },
  {
   "title": "Written Estimate",
   "text": "You receive a written estimate describing the recommended repair or replacement, materials and scope."
  },
  {
   "title": "Planning & Scheduling",
   "text": "We coordinate materials, scheduling and site logistics around your home or building."
  },
  {
   "title": "Installation or Repair",
   "text": "We complete the approved work, including the flashing, edges and drainage."
  },
  {
   "title": "Cleanup & Final Walkthrough",
   "text": "We clean the work area and review the completed work with you."
  }
 ],
 "faqTitle": "Common Roofing Questions",
 "faqs": [
  {
   "question": "Do I need a repair or replacement?",
   "answer": "We assess the roof before recommending a scope."
  },
  {
   "question": "Do you handle storm damage?",
   "answer": "We document visible exterior damage and discuss repairs. Your insurer determines coverage."
  },
  {
   "question": "Do you offer a warranty?",
   "answer": "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Applicable manufacturer warranties and workmanship coverage are outlined in your project agreement."
  },
  {
   "question": "Do you provide residential and commercial roofing services?",
   "answer": "Yes. We work on residential pitched roofs, including asphalt shingle roofs on homes and two-flats, and on flat and low-slope roofs for residential and commercial properties."
  },
  {
   "question": "Do you handle roof repairs as well as full replacements?",
   "answer": "Yes. We do both, and we tell you honestly which one your roof needs. See {Roof Repair}(/roofing/roof-repair) and {Roof Replacement}(/roofing/roof-replacement) for how each works."
  },
  {
   "question": "What flat roofing systems do you install?",
   "answer": "We install TPO, EPDM and torch-down modified bitumen systems. The right one depends on the building, the existing roof, foot traffic and drainage. See {Flat Roofing}(/roofing/flat-roofing) for more."
  },
  {
   "question": "Do you offer roof painting and coating?",
   "answer": "Yes. We provide roof painting and coating services for suitable roofs. A coating is not right for every roof: it depends on the roofing material, its condition and the goal of the work, so we assess the roof and explain whether a coating makes sense before recommending one."
  },
  {
   "question": "How can I request a roofing estimate?",
   "answer": "Use the {estimate request form}(/contact) or call (773) 453-4770. We inspect the roof, photograph what we find, and send written findings with an estimate."
  }
 ]
}
const NEW_ROOFING = servicePagesDefaults.find((p) => p.path === "roofing") as unknown as Data
const RETIRED = ["roofing/roof-replacement", "roofing/roof-repair", "roofing/flat-roofing", "storm-damage-restoration"]
const LINKS: [string, string][] = [
  ["/roofing/roof-replacement", "/roofing#shingle-roofing"],
  ["/roofing/roof-repair", "/roofing#roof-repairs"],
  ["/roofing/flat-roofing", "/roofing#flat-roofing"],
  ["/storm-damage-restoration", "/resources/what-to-do-after-hail-or-wind-damage"],
]

const strip = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(strip) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Data).filter(([k, x]) => k !== "id" && x !== null && x !== undefined && x !== "" && x !== false && !(Array.isArray(x) && x.length === 0)).map(([k, x]) => [k, strip(x)]))
    : v
const same = (a: unknown, b: unknown) => JSON.stringify(strip(a)) === JSON.stringify(strip(b))
const empty = (v: unknown) => v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0)

/** Replace an untouched old default, fill a new empty field, keep anything else */
function merge(cur: unknown, old: unknown, next: unknown): unknown {
  if (old === undefined) return empty(cur) ? next : cur
  if (next && typeof next === "object" && !Array.isArray(next) && old && typeof old === "object" && !Array.isArray(old)) {
    const c = (cur ?? {}) as Data
    const out: Data = { ...c }
    for (const [k, v] of Object.entries(next as Data)) out[k] = merge(c[k], (old as Data)[k], v)
    return out
  }
  return same(cur, old) ? next : cur
}

const rewrite = (v: unknown): unknown => {
  if (typeof v === "string") return LINKS.reduce((s, [a, b]) => s.split(a).join(b), v)
  if (Array.isArray(v)) return v.map(rewrite)
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Data).map(([k, x]) => [k, rewrite(x)]))
  return v
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const ctx = { skipPublish: true }
  // Photo slot names and existing photos resolve to media by filename (uploaded copies may carry "-1")
  const media: MediaResolver = async (ref) => {
    const src = typeof ref === "string" ? imagesDefaults[ref as keyof typeof imagesDefaults]?.src : (ref as { src?: string } | null)?.src
    if (!src) return null
    const base = path.basename(src.split("?")[0])
    const ext = path.extname(base)
    const stem = base.slice(0, -ext.length).replace(/-\d+$/, "")
    const found = await payload.find({ collection: "media", where: { filename: { like: stem } }, limit: 50, overrideAccess: true, req })
    const docs = found.docs as { id: number; filename?: string }[]
    const re = new RegExp(`^${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(-\\d+)?${ext.replace(".", "\\.")}$`)
    return (docs.find((d) => d.filename === base) ?? docs.find((d) => re.test(d.filename ?? "")))?.id ?? null
  }

  /* 1. Roofing page */
  const { docs: roofDocs } = await payload.find({ collection: "services", where: { path: { equals: "roofing" } }, depth: 1, limit: 1, overrideAccess: true, req })
  if (roofDocs[0]) {
    const page = fromCms(Services.fields, roofDocs[0] as unknown as Data)
    const patch: Data = {}
    const cleared: string[] = []
    for (const k of new Set([...Object.keys(OLD_ROOFING), ...Object.keys(NEW_ROOFING)])) {
      if (k === "path" || k === "serviceId" || k === "name") continue
      if (NEW_ROOFING[k] === undefined) {
        if (!empty(page[k]) && same(page[k], OLD_ROOFING[k])) cleared.push(k)
        continue
      }
      const merged = merge(page[k], OLD_ROOFING[k], NEW_ROOFING[k])
      if (!same(merged, page[k])) patch[k] = merged
    }
    if (Object.keys(patch).length || cleared.length) {
      const data = await toCms(Services.fields, { ...page, ...patch }, media)
      const only: Data = Object.fromEntries(Object.keys(patch).map((k) => [k, data[k]]))
      for (const k of cleared) only[k] = Array.isArray(page[k]) ? [] : { eyebrow: null, heading: null, intro: null, items: [] }
      await payload.update({ collection: "services", id: roofDocs[0].id, data: only as never, overrideAccess: true, context: ctx, req })
      payload.logger.info(`[roofing_v3] roofing: ${Object.keys(patch).join(", ")}${cleared.length ? `; cleared ${cleared.join(", ")}` : ""}`)
    }
  }

  /* 2. Core services without storm */
  const settingsDoc = await payload.findGlobal({ slug: "site-settings", depth: 0, overrideAccess: true, req })
  const settings = fromCms(SiteSettings.fields, settingsDoc as unknown as Data)
  const core = (settings.coreServices ?? []) as { id: string }[]
  if (core.some((c) => c.id === "storm-damage-restoration")) {
    const data = await toCms(SiteSettings.fields, { ...settings, coreServices: core.filter((c) => c.id !== "storm-damage-restoration") }, async () => null)
    await payload.updateGlobal({ slug: "site-settings", data: { coreServices: data.coreServices } as never, overrideAccess: true, context: ctx, req })
    payload.logger.info("[roofing_v3] site-settings: storm removed from coreServices")
  }

  /* 3. Retired pages */
  const gone = await payload.delete({ collection: "services", where: { path: { in: RETIRED } }, overrideAccess: true, context: ctx, req })
  if (gone.docs.length) payload.logger.info(`[roofing_v3] deleted ${gone.docs.map((d) => (d as { path?: string }).path).join(", ")}`)

  /* 4. Links */
  for (const { slug } of collectionSources) {
    const { docs } = await payload.find({ collection: slug, depth: 0, limit: 500, pagination: false, overrideAccess: true, req })
    for (const doc of docs as unknown as Data[]) {
      const patch: Data = {}
      for (const [k, v] of Object.entries(doc)) {
        if (k === "id" || k === "createdAt" || k === "updatedAt") continue
        let next = rewrite(v)
        // An article never lists itself as related reading
        if (slug === "articles" && k === "related" && Array.isArray(next)) {
          const own = `/resources/${doc.slug}`
          const rows = next as Data[]
          if (rows.some((r) => r.href === own)) {
            next = rows.filter((r) => r.href !== own)
            if (!(next as Data[]).some((r) => r.href === "/gutters")) next = [...(next as Data[]), { name: "Gutters", href: "/gutters" }]
          }
        }
        if (JSON.stringify(next) !== JSON.stringify(v)) patch[k] = next
      }
      if (Object.keys(patch).length) {
        await payload.update({ collection: slug, id: doc.id as number, data: patch as never, depth: 0, overrideAccess: true, context: ctx, req })
        payload.logger.info(`[roofing_v3] links: ${slug} ${String(doc.slug ?? doc.path ?? doc.id)} (${Object.keys(patch).join(", ")})`)
      }
    }
  }
  for (const { slug } of globalSources) {
    const doc = (await payload.findGlobal({ slug, depth: 0, overrideAccess: true, req })) as unknown as Data
    const patch: Data = {}
    for (const [k, v] of Object.entries(doc)) {
      if (k === "id" || k === "createdAt" || k === "updatedAt" || k === "globalType") continue
      const next = rewrite(v)
      if (JSON.stringify(next) !== JSON.stringify(v)) patch[k] = next
    }
    if (Object.keys(patch).length) {
      await payload.updateGlobal({ slug, data: patch as never, depth: 0, overrideAccess: true, context: ctx, req })
      payload.logger.info(`[roofing_v3] links: ${slug} (${Object.keys(patch).join(", ")})`)
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content changes are not reverted automatically (restore the pre-deploy backup if needed).
}
