import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import { contentSeeded } from "../migration-helpers"

import { About } from "@/payload/globals"
import { fromCms, toCms } from "@/payload/transform"

/*
 * Brief v2 (Dec 2026) copy for the About page, including the leadership bios.
 * Data only. Each top-level field is replaced only while it still equals the
 * earlier default (edits made in /admin are kept). skipPublish: no deploy hook.
 */
type Data = Record<string, unknown>
const OLD: Data = {
 "heading": "An exterior company built on doing it properly.",
 "intro": "Alderline Exteriors is a roofing, siding and gutter company serving homes and commercial buildings across Chicago and the nearby suburbs. We inspect, explain what we find, put it in writing, and do the work properly.",
 "story": {
  "eyebrow": "Our story",
  "heading": "Built Around a Better Way of Doing Business.",
  "body": [
   "Alderline Exteriors started with a simple idea: exterior work should be straightforward. You should understand what is being recommended and why, know what to expect at each step, and see the finished work before anyone calls it done.",
   "In practice that means honest recommendations, a written estimate, an organized job site and a walkthrough at the end of every project."
  ]
 },
 "coordinated": {
  "eyebrow": "Roofing, siding & gutters",
  "heading": "One Exterior. A Coordinated Approach.",
  "body": [
   "Roofing, siding, and gutters are separate systems, but the way they connect plays an important role in protecting a building. From roof edges and flashing to siding transitions and drainage, the details between these systems matter.",
   "Alderline approaches exterior projects with an understanding of how these components work together, helping property owners make informed decisions about repairs, replacements, and improvements."
  ],
  "capabilities": [
   {
    "name": "Asphalt shingle roofing",
    "href": "/roofing/roof-replacement"
   },
   {
    "name": "TPO and EPDM roofing",
    "href": "/roofing/flat-roofing"
   },
   {
    "name": "Torch-down modified bitumen",
    "href": "/roofing/flat-roofing"
   },
   {
    "name": "Roof repairs and replacements",
    "href": "/roofing/roof-repair"
   },
   {
    "name": "Roof painting and coatings",
    "href": "/roofing"
   },
   {
    "name": "Siding installation and replacement",
    "href": "/siding"
   },
   {
    "name": "Seamless gutter systems",
    "href": "/gutters"
   },
   {
    "name": "Storm damage restoration",
    "href": "/storm-damage-restoration"
   }
  ]
 },
 "areas": "Alderline Exteriors serves residential and commercial property owners throughout Chicago's north and northwest side and nearby suburbs, including Park Ridge, Norridge, Skokie, Des Plaines, and surrounding communities.",
 "team": {
  "eyebrow": "The team",
  "heading": "The people behind Alderline.",
  "intro": "A local team, and the people who run Alderline day to day.",
  "members": [
   {
    "name": "Kevin Alvarado",
    "role": "General Manager"
   },
   {
    "name": "Jeffry Ventura",
    "role": "Operations Manager"
   }
  ]
 }
}
const NEW: Data = {
 "heading": "A Local Team. A Clear Approach.",
 "intro": "Alderline Exteriors provides roofing, siding and gutter solutions for residential and commercial properties throughout Chicago and the surrounding suburbs. Our team includes skilled tradespeople with over 20 years of hands-on industry experience.",
 "story": {
  "eyebrow": "Our story",
  "heading": "Built Around a Better Way of Doing Business.",
  "body": [
   "We combine hands-on craftsmanship with professional project management, clear communication and dependable service. We serve customers in English and Spanish.",
   "You should understand what is being recommended and why, know what to expect at each step, and see the finished work before anyone calls it done. In practice that means honest recommendations, a written estimate, an organized job site and a walkthrough at the end of every project."
  ]
 },
 "coordinated": {
  "eyebrow": "Roofing, siding & gutters",
  "heading": "One Exterior. A Coordinated Approach.",
  "body": [
   "Roofing, siding, and gutters are separate systems, but the way they connect plays an important role in protecting a building. From roof edges and flashing to siding transitions and drainage, the details between these systems matter.",
   "Alderline approaches exterior projects with an understanding of how these components work together, helping property owners make informed decisions about repairs, replacements, and improvements."
  ],
  "capabilities": [
   {
    "name": "Asphalt shingle roofing",
    "href": "/roofing/roof-replacement"
   },
   {
    "name": "TPO and EPDM roofing",
    "href": "/roofing/flat-roofing"
   },
   {
    "name": "Torch-down modified bitumen",
    "href": "/roofing/flat-roofing"
   },
   {
    "name": "Roof repairs and replacements",
    "href": "/roofing/roof-repair"
   },
   {
    "name": "Roof painting and coatings",
    "href": "/roofing"
   },
   {
    "name": "Siding installation and replacement",
    "href": "/siding"
   },
   {
    "name": "Seamless gutter systems",
    "href": "/gutters"
   },
   {
    "name": "Storm damage restoration",
    "href": "/storm-damage-restoration"
   },
   {
    "name": "Interior restoration after roof leaks",
    "href": "/interior-restoration"
   }
  ]
 },
 "areas": "Alderline Exteriors serves residential and commercial property owners throughout Chicago and the surrounding suburbs. Outside our listed cities? Contact us to confirm availability.",
 "team": {
  "eyebrow": "The team",
  "heading": "Meet the team.",
  "intro": "The people who run Alderline day to day.",
  "members": [
   {
    "name": "Kevin Alvarado",
    "role": "General Manager",
    "bio": "Kevin has six years of business management experience across property maintenance, landscaping and general contracting. He oversees business operations, customer relations and company development, with a focus on clear communication and a professional customer experience."
   },
   {
    "name": "Jeffry Ventura",
    "role": "Operations Manager",
    "bio": "Jeffry brings three years of job-site leadership as a foreman, broad trade knowledge and a specialty in roofing, siding and gutters. He oversees and performs field work, coordinates crews and focuses on quality workmanship and efficient project execution."
   }
  ]
 }
}

const strip = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(strip) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Data).filter(([k, x]) => k !== "id" && x !== null && x !== undefined).map(([k, x]) => [k, strip(x)]))
    : v
const same = (a: unknown, b: unknown) => JSON.stringify(strip(a)) === JSON.stringify(strip(b))
const noMedia = async () => null

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const doc = await payload.findGlobal({ slug: "about", depth: 0, overrideAccess: true, req })
  const about = fromCms(About.fields, doc as unknown as Data)
  const patch: Data = {}
  for (const [k, v] of Object.entries(NEW)) if (same(about[k], OLD[k])) patch[k] = v
  if (!Object.keys(patch).length) return
  const data = await toCms(About.fields, { ...about, ...patch }, noMedia)
  const only = Object.fromEntries(Object.keys(patch).map((k) => [k, data[k]]))
  await payload.updateGlobal({ slug: "about", data: only as never, overrideAccess: true, context: { skipPublish: true }, req })
  payload.logger.info(`[about_v2_copy] ${Object.keys(patch).join(", ")}`)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Copy changes are not reverted automatically.
}
