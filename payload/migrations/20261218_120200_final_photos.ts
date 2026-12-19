import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import path from "node:path"

import { contentSeeded } from "../migration-helpers"
import { Home } from "@/payload/globals"
import { Services } from "@/payload/collections/content"
import { fromCms, toCms, type MediaResolver } from "@/payload/transform"
import { imagesDefaults } from "@/lib/content/images"
import { homeDefaults } from "@/lib/content/home"
import { servicePagesDefaults } from "@/lib/content/services"

/*
 * Final revisions (Kevin's brief, 17 Dec 2026), data only: photos.
 * - Service pages: when a page's sections are untouched (text and photos as
 *   last shipped), they are replaced with the new set (Interior Restoration's
 *   flooring/trim split included). Otherwise only a section photo that is still
 *   the old default changes. Hero photos change only while still the default.
 * - Home: service-card and Interior band photo slots change only while untouched.
 * New photos are uploaded to the media library on first use.
 * skipPublish: never triggers the Vercel deploy hook.
 */
type Data = Record<string, unknown>
const OLD_PAGES: Record<string, { hero: string; sections: Data[] }> = {
 "roofing": {
  "hero": "roofing",
  "sections": [
   {
    "anchor": "shingle-roofing",
    "roofType": "Roof Replacement",
    "heading": "Shingle Roofing",
    "body": [
     "Protect your property with a roof replacement planned around your needs. We offer architectural, 3-tab and designer/luxury shingles. We evaluate the existing roof and provide a written proposal covering removal, installation, flashing and cleanup as applicable."
    ],
    "points": [
     {
      "title": "Architectural shingles",
      "text": "Layered, dimensional shingles and the most common choice for pitched roofs in the Chicago area."
     },
     {
      "title": "3-tab shingles",
      "text": "Flat, single-layer shingles with a uniform look."
     },
     {
      "title": "Designer and luxury shingles",
      "text": "Heavier profiles with the look of slate or wood shake."
     }
    ],
    "image": "roofReplacement"
   },
   {
    "anchor": "flat-roofing",
    "roofType": "Flat Roofing",
    "heading": "Flat & Low-Slope Roofing",
    "body": [
     "Flat roofs require careful attention to drainage, seams and flashing. We offer modified bitumen (torch-down), TPO, EPDM and PVC systems, plus suitable roof coatings. We evaluate existing conditions and recommend a repair, coating or replacement suited to the property."
    ],
    "points": [
     {
      "title": "Modified bitumen (torch-down)",
      "text": "A layered, asphalt-based membrane, common on two-flats, garages and commercial roofs."
     },
     {
      "title": "TPO",
      "text": "A light-colored single-ply membrane with heat-welded seams."
     },
     {
      "title": "EPDM",
      "text": "A single-ply synthetic rubber membrane."
     },
     {
      "title": "PVC",
      "text": "A single-ply membrane with heat-welded seams."
     },
     {
      "title": "Roof coatings",
      "text": "For suitable roofs, once we have confirmed the material and its condition."
     }
    ],
    "image": "flatRoofing"
   },
   {
    "anchor": "roof-repairs",
    "roofType": "Roof Repair",
    "heading": "Roof Repairs",
    "body": [
     "Missing shingles, damaged flashing or interior water stains? We assess visible roof conditions and recommend targeted repairs when practical. If replacement is the better option, we explain why.",
     "Emergency roof repairs are available subject to crew availability; call (773) 453-4770 for urgent assistance."
    ],
    "points": [
     {
      "title": "Roof leaks",
      "text": "Traced to the source before we recommend a repair."
     },
     {
      "title": "Damaged or missing shingles",
      "text": "Replaced to match where matching material is available."
     },
     {
      "title": "Flashing and roof penetrations",
      "text": "Walls, chimneys, vents and other roof transitions."
     },
     {
      "title": "Emergency repairs",
      "text": "Subject to crew availability. Call for urgent requests."
     }
    ],
    "image": "roofRepair"
   }
  ]
 },
 "siding": {
  "hero": "siding",
  "sections": [
   {
    "anchor": "siding-installation",
    "heading": "Siding Installation & Replacement",
    "body": [
     "Choose from vinyl, fiber cement, engineered wood and aluminum siding, as appropriate for the property."
    ],
    "points": [
     {
      "title": "Vinyl siding",
      "text": "Low maintenance, in a wide range of styles and colors."
     },
     {
      "title": "Fiber cement siding",
      "text": "A heavier, weather-resistant board with a refined look."
     },
     {
      "title": "Engineered wood siding",
      "text": "The look of natural wood in a manufactured product."
     },
     {
      "title": "Aluminum siding",
      "text": "A lightweight metal option."
     }
    ],
    "image": "siding"
   },
   {
    "anchor": "siding-repairs",
    "heading": "Siding Repairs",
    "body": [
     "Address localized damage when repair is practical and matching materials are available."
    ],
    "points": [
     {
      "title": "Damaged or missing panels",
      "text": "Replaced where matching material is available."
     },
     {
      "title": "Loose sections",
      "text": "Re-secured, with the surrounding siding checked."
     }
    ],
    "image": "sidingVinyl"
   },
   {
    "anchor": "soffit-fascia-trim",
    "heading": "Soffit, Fascia & Trim",
    "body": [
     "Repair or replace these components as needed; review related flashing and exterior details as part of the scope."
    ],
    "points": [
     {
      "title": "Soffit",
      "text": "Repair or replacement under the roof overhang."
     },
     {
      "title": "Fascia",
      "text": "The board along the roof edge that carries the gutters."
     },
     {
      "title": "Trim and related flashing",
      "text": "Corners, windows and other exterior details."
     }
    ],
    "image": "sidingFiberCement"
   }
  ]
 },
 "gutters": {
  "hero": "gutters",
  "sections": [
   {
    "anchor": "seamless-gutters",
    "heading": "Gutter Installation & Replacement",
    "body": [
     "5-inch and 6-inch seamless gutters, sized for the property."
    ],
    "points": [
     {
      "title": "5-inch and 6-inch options",
      "text": "Sized for the roof area and how much water it sheds."
     },
     {
      "title": "Seamless runs",
      "text": "Formed to length, with fewer joints along the roof edge."
     }
    ],
    "image": "gutters"
   },
   {
    "anchor": "repairs-downspouts",
    "heading": "Gutter Repairs & Downspouts",
    "body": [
     "Repair suitable existing systems and improve water discharge."
    ],
    "points": [
     {
      "title": "Gutter repairs",
      "text": "Leaks, loose sections and sagging runs."
     },
     {
      "title": "Downspouts",
      "text": "Replaced or re-routed as part of an agreed drainage scope."
     }
    ],
    "image": "gutterDetail"
   },
   {
    "anchor": "gutter-guards",
    "heading": "Gutter Guards",
    "body": [
     "Help reduce debris buildup; maintenance may still be needed."
    ],
    "points": [
     {
      "title": "Less debris in the gutters",
      "text": "Fewer clogs from leaves and seed pods."
     }
    ],
    "image": "gutterHome"
   },
   {
    "anchor": "fascia",
    "heading": "Fascia",
    "body": [
     "Discuss damaged wood repairs if identified."
    ]
   }
  ]
 },
 "interior-restoration": {
  "hero": "interior",
  "sections": [
   {
    "anchor": "drywall-ceilings",
    "heading": "Drywall & Ceilings",
    "body": [
     "Restore affected drywall and ceilings as defined in the written scope."
    ],
    "points": [
     {
      "title": "Water-damaged drywall",
      "text": "Removed and replaced where needed."
     },
     {
      "title": "Ceilings",
      "text": "Repaired and finished ready for paint."
     }
    ],
    "image": "interior"
   },
   {
    "anchor": "painting-insulation",
    "heading": "Painting & Insulation",
    "body": [
     "Damaged insulation replacement and painting of the restored areas."
    ],
    "points": [
     {
      "title": "Insulation",
      "text": "Replaced in the affected areas."
     },
     {
      "title": "Painting",
      "text": "Walls and ceilings finished to match."
     }
    ]
   },
   {
    "anchor": "flooring-trim",
    "heading": "Flooring, Trim & Finish Carpentry",
    "body": [
     "Restore affected finishes and materials as defined in the written scope."
    ],
    "points": [
     {
      "title": "Flooring",
      "text": "Repair or replacement of water-damaged flooring."
     },
     {
      "title": "Trim and finish carpentry",
      "text": "Baseboards, casings and other interior trim."
     }
    ]
   },
   {
    "anchor": "our-approach",
    "heading": "Our Approach",
    "body": [
     "Identify and address the source of water intrusion, assess the affected interior and confirm it is ready for reconstruction, then provide a clear scope for restoring damaged materials and finishes."
    ]
   }
  ]
 }
}
const OLD_HOME = {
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
 ],
 "interior": "interior"
}

/** A photo compares by file name: a slot name ("siding") and the uploaded copy ("…-1.jpg") are the same photo */
const photoName = (v: unknown): unknown => {
  const src = typeof v === "string" ? imagesDefaults[v as keyof typeof imagesDefaults]?.src ?? v : (v as { src?: string } | null)?.src
  return typeof src === "string" ? decodeURIComponent(path.basename(src.split("?")[0])).replace(/-[1-9]\d?(\.\w+)$/, "$1") : v
}
const strip = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(strip) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Data).filter(([k, x]) => k !== "id" && x !== null && x !== undefined && x !== "" && x !== false && !(Array.isArray(x) && x.length === 0)).map(([k, x]) => [k, k === "image" ? photoName(x) : strip(x)]))
    : v
const same = (a: unknown, b: unknown) => JSON.stringify(strip(a)) === JSON.stringify(strip(b))

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const ctx = { skipPublish: true }
  // Photo slot names and existing photos resolve to media by filename (uploaded copies may carry "-1")
  const media: MediaResolver = async (ref) => {
    const src = typeof ref === "string" ? imagesDefaults[ref as keyof typeof imagesDefaults]?.src : (ref as { src?: string } | null)?.src
    if (!src) return null
    const base = decodeURIComponent(path.basename(src.split("?")[0]))
    const ext = path.extname(base)
    const stem = base.slice(0, -ext.length).replace(/-[1-9]\d?$/, "")
    const exact = await payload.find({ collection: "media", where: { filename: { equals: base } }, limit: 1, overrideAccess: true, req })
    const found = exact.docs.length ? exact : await payload.find({ collection: "media", where: { filename: { like: stem } }, limit: 200, sort: "id", overrideAccess: true, req })
    const docs = found.docs as { id: number; filename?: string }[]
    const re = new RegExp(`^${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(-[1-9]\\d?)?${ext.replace(".", "\\.")}$`)
    const hit = docs.find((d) => d.filename === base) ?? docs.find((d) => re.test(d.filename ?? ""))
    if (hit) return hit.id
    // A photo slot the live library never received (e.g. "interior"): upload it from public/
    const slot = typeof ref === "string" ? imagesDefaults[ref as keyof typeof imagesDefaults] : null
    if (!slot?.src.startsWith("/images/")) return null
    const file = path.join(process.cwd(), "public", slot.src)
    try {
      const created = await payload.create({ collection: "media", data: { alt: slot.alt } as never, filePath: file, overrideAccess: true, context: ctx, req })
      payload.logger.info(`[final_photos] uploaded ${base}`)
      return created.id
    } catch (e) {
      payload.logger.warn(`[final_photos] could not upload ${base}: ${String(e)}`)
      return null
    }
  }



  /* Service pages */
  for (const [pagePath, OLD] of Object.entries(OLD_PAGES)) {
    const NEW = servicePagesDefaults.find((p) => p.path === pagePath)
    const { docs } = await payload.find({ collection: "services", where: { path: { equals: pagePath } }, depth: 1, limit: 1, overrideAccess: true, req })
    if (!docs[0] || !NEW) continue
    const page = fromCms(Services.fields, docs[0] as unknown as Data)
    const patch: Data = {}
    let rawSections: Data[] | null = null
    const hero = (page.hero ?? {}) as Data
    if (photoName(hero.image) === photoName(OLD.hero) && photoName(OLD.hero) !== photoName(NEW.hero.image)) {
      patch.hero = { ...hero, image: NEW.hero.image }
    }
    const cur = (page.sections ?? []) as Data[]
    if (same(cur, OLD.sections)) {
      if (!same(cur, NEW.sections)) patch.sections = NEW.sections
    } else {
      // Sections were edited in /admin: only swap photos that are still the old default.
      // Work on the stored rows so every other photo keeps its exact media record.
      const raw = ((docs[0] as unknown as Data).sections ?? []) as Data[]
      let changed = false
      const nextRaw: Data[] = []
      for (let i = 0; i < raw.length; i++) {
        const sec = cur[i] ?? {}
        const row = { ...raw[i] }
        const keep = row.image && typeof row.image === "object" ? (row.image as { id?: number }).id ?? null : row.image ?? null
        row.image = keep
        const was = OLD.sections.find((o) => o.anchor && o.anchor === sec.anchor)
        const now = (NEW.sections as unknown as Data[]).find((n) => n.anchor && n.anchor === sec.anchor)
        if (was && now && now.image && photoName(sec.image) === photoName(was.image) && photoName(was.image) !== photoName(now.image)) {
          const id = await media(now.image)
          if (id) { row.image = id; changed = true }
        }
        nextRaw.push(row)
      }
      if (changed) rawSections = nextRaw
    }
    if (!Object.keys(patch).length && !rawSections) continue
    const only: Data = {}
    if (Object.keys(patch).length) {
      // Only new defaults (photo slot names) go through toCms here, never an editor's photo
      const data = await toCms(Services.fields, { ...page, ...patch }, media)
      for (const k of Object.keys(patch)) only[k] = data[k]
    }
    if (rawSections) only.sections = rawSections
    await payload.update({ collection: "services", id: docs[0].id, data: only as never, depth: 0, overrideAccess: true, context: ctx, req })
    payload.logger.info(`[final_photos] ${pagePath}: ${Object.keys(only).join(", ")}${rawSections ? " (photos only)" : ""}`)
  }

  /* Home: card and Interior band photo slots (slot names, not uploads) */
  const homeDoc = await payload.findGlobal({ slug: "home", depth: 0, overrideAccess: true, req })
  const home = fromCms(Home.fields, homeDoc as unknown as Data)
  const services = (home.services ?? {}) as Data
  const cards = ((services.cards ?? []) as Data[]).map((c) => {
    const was = OLD_HOME.cards.find((o: Data) => o.href === c.href)
    const now = homeDefaults.services.cards.find((n) => n.href === c.href)
    return was && now && c.image === was.image && was.image !== now.image ? { ...c, image: now.image } : c
  })
  const interior = { ...((home.interior ?? {}) as Data) }
  if (interior.image === OLD_HOME.interior && OLD_HOME.interior !== homeDefaults.interior.image) interior.image = homeDefaults.interior.image
  const homePatch: Data = {}
  if (JSON.stringify(cards) !== JSON.stringify(services.cards ?? [])) homePatch.services = { ...services, cards }
  if (JSON.stringify(interior) !== JSON.stringify(home.interior ?? {})) homePatch.interior = interior
  if (Object.keys(homePatch).length) {
    const data = await toCms(Home.fields, { ...home, ...homePatch }, async () => null)
    const only = Object.fromEntries(Object.keys(homePatch).map((k) => [k, data[k]]))
    await payload.updateGlobal({ slug: "home", data: only as never, overrideAccess: true, context: ctx, req })
    payload.logger.info(`[final_photos] home: ${Object.keys(homePatch).join(", ")}`)
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content changes are not reverted automatically (restore the pre-deploy backup if needed).
}
