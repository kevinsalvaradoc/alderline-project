import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import { contentSeeded } from "../migration-helpers"

import { Home, SiteSettings } from "@/payload/globals"
import { fromCms, toCms } from "@/payload/transform"

/*
 * Brief v2 (Dec 2026) copy for the home page and shared lists.
 * Data only, no schema change. Each value is replaced only while the database
 * still holds the original default (so anything edited in /admin is kept).
 * Runs with skipPublish, so it never triggers the Vercel deploy hook.
 * The old and new values are embedded here on purpose: a migration must not
 * change meaning when lib/content changes later.
 */

type Data = Record<string, unknown>
const OLD = {
 "home": {
  "hero": {
   "eyebrow": "Roofing, siding & gutters in Chicago",
   "lines": [
    "Shingle Roof Replacement",
    "in Chicago & the Suburbs."
   ],
   "intro": "Tear-off to the deck, a complete roof system underneath and a written estimate before work begins. Alderline also handles flat roofs, siding, gutters and storm damage for homes and commercial buildings.",
   "image": "hero",
   "secondary": {
    "label": "How a roof replacement works",
    "href": "/roofing/roof-replacement"
   }
  },
  "services": {
   "eyebrow": "Our services",
   "heading": "Roof replacement first. The whole exterior when you need it.",
   "lead": "Roofing, siding and gutters for homes and commercial buildings, from a single repair to a complete exterior."
  },
  "standard": {
   "eyebrow": "The Alderline Standard",
   "heading": "A better experience from start to finish.",
   "lead": "What you can expect on every job, whatever its size."
  },
  "process": {
   "eyebrow": "How a project runs",
   "heading": "Six steps, and you know each one before it happens.",
   "lead": "No surprises on scope, schedule or price. You see the findings, approve the plan, and walk the finished work with us."
  },
  "projects": {
   "eyebrow": "Featured projects",
   "heading": "Recent work.",
   "lead": "Real projects from our own job sites. No stock photos."
  },
  "areas": {
   "eyebrow": "Where we work",
   "heading": "Chicago's north and northwest side, and the suburbs next door.",
   "lead": "Chicago's north and northwest side, Park Ridge, Norridge, Skokie, Des Plaines and nearby suburbs, close enough to inspect quickly and to come back when you need us."
  },
  "cta": {
   "text": "Whether you're planning a roof replacement, updating your siding, improving drainage, or addressing storm damage, Alderline Exteriors is ready to discuss your project and help you understand the next steps."
  }
 },
 "site": {
  "trustPoints": [
   {
    "icon": "doc",
    "label": "Written estimates"
   },
   {
    "icon": "craft",
    "label": "Shingle & flat roofing"
   },
   {
    "icon": "building",
    "label": "Residential & commercial"
   },
   {
    "icon": "pin",
    "label": "Chicago & surrounding suburbs"
   }
  ],
  "projectProcess": [
   {
    "title": "Initial Consultation",
    "text": "We discuss the property, what you are seeing, and the work you are considering."
   },
   {
    "title": "Inspection & Assessment",
    "text": "We evaluate accessible roofing, siding and gutter conditions and photograph what we find."
   },
   {
    "title": "Written Estimate",
    "text": "Clear findings and a written estimate outlining the recommended scope of work."
   },
   {
    "title": "Planning & Installation",
    "text": "Materials and scheduling are coordinated, and the approved work is completed with care."
   },
   {
    "title": "Cleanup & Quality Review",
    "text": "We clean the work area and check the completed work against the approved scope."
   },
   {
    "title": "Final Walkthrough",
    "text": "We walk the finished work with you and answer any remaining questions."
   }
  ],
  "serviceAreaText": "Chicago's north and northwest side and the nearby suburbs, including Park Ridge, Des Plaines, Skokie and Norridge.",
  "hours": null
 }
} as const
const NEW = {
 "home": {
  "hero": {
   "eyebrow": "Chicago & surrounding suburbs",
   "lines": [
    "Roofing, Siding & Gutters",
    "Built Right. Made to Last."
   ],
   "intro": "Roofing, siding and gutter repairs and replacements for Chicago-area homes and businesses. Clear estimates, dependable communication and attention to the details that protect your property.",
   "image": "hero",
   "secondary": {
    "label": "How a roof replacement works",
    "href": "/roofing/roof-replacement"
   }
  },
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
  "process": {
   "eyebrow": "How it works",
   "heading": "Getting started is simple.",
   "lead": "Three steps from your first call to the finished work."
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
  },
  "cta": {
   "heading": "Planning an exterior project?",
   "text": "Get a clear estimate from our local team."
  }
 },
 "site": {
  "trustPoints": [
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
  ],
  "projectProcess": [
   {
    "title": "Request an estimate",
    "text": "Tell us what you need."
   },
   {
    "title": "Review your options",
    "text": "We assess the property and provide a written proposal."
   },
   {
    "title": "Schedule the work",
    "text": "Once approved, we agree on timing and complete the project."
   }
  ],
  "serviceAreaText": "Chicago and the surrounding north, northwest and near-west suburbs.",
  "hours": "Mon to Fri, 8 AM to 4 PM CT. Limited weekend appointments."
 }
} as const

const strip = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(strip) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Data).filter(([k]) => k !== "id").map(([k, x]) => [k, strip(x)]))
    : v
const same = (a: unknown, b: unknown) => JSON.stringify(strip(a)) === JSON.stringify(strip(b))
const empty = (v: unknown) => v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0)

/** Field-by-field upgrade of one group: replace values that still equal the old default. */
function upgradeGroup(current: Data | undefined, oldG: Data, newG: Data): Data | null {
  const cur = current ?? {}
  const next: Data = { ...cur }
  let changed = false
  for (const [k, v] of Object.entries(newG)) {
    if ((k in oldG && same(cur[k], oldG[k])) || (!(k in oldG) && empty(cur[k]))) {
      if (!same(cur[k], v)) { next[k] = v; changed = true }
    }
  }
  return changed ? next : null
}

const noMedia = async () => null

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const context = { skipPublish: true }

  // Home page
  const homeDoc = await payload.findGlobal({ slug: "home", depth: 0, overrideAccess: true, req })
  const home = fromCms(Home.fields, homeDoc as unknown as Data)
  const homePatch: Data = {}
  for (const [group, newG] of Object.entries(NEW.home)) {
    const up = upgradeGroup(home[group] as Data | undefined, (OLD.home as Data)[group] as Data, newG as Data)
    if (up) homePatch[group] = up
  }
  if (Object.keys(homePatch).length) {
    const data = await toCms(Home.fields, { ...home, ...homePatch }, noMedia)
    const only = Object.fromEntries(Object.keys(homePatch).map((k) => [k, data[k]]))
    await payload.updateGlobal({ slug: "home", data: only as never, overrideAccess: true, context, req })
    payload.logger.info(`[redesign_v2_copy] home: ${Object.keys(homePatch).join(", ")}`)
  }

  // Shared lists and settings
  const siteDoc = await payload.findGlobal({ slug: "site-settings", depth: 0, overrideAccess: true, req })
  const site = fromCms(SiteSettings.fields, siteDoc as unknown as Data)
  const sitePatch: Data = {}
  for (const [k, v] of Object.entries(NEW.site)) {
    const o = (OLD.site as Data)[k]
    if ((o !== undefined && o !== null && same(site[k], o)) || empty(site[k])) {
      if (!same(site[k], v)) sitePatch[k] = v
    }
  }
  if (Object.keys(sitePatch).length) {
    const data = await toCms(SiteSettings.fields, { ...site, ...sitePatch }, noMedia)
    const only = Object.fromEntries(Object.keys(sitePatch).map((k) => [k, data[k]]))
    await payload.updateGlobal({ slug: "site-settings", data: only as never, overrideAccess: true, context, req })
    payload.logger.info(`[redesign_v2_copy] site-settings: ${Object.keys(sitePatch).join(", ")}`)
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Copy changes are not reverted automatically; restore earlier wording in /admin if needed.
}
