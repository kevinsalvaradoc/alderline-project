/**
 * Round-trip check: compares the pulled CMS snapshot (lib/content/cms/*.json)
 * with the defaults it was seeded from. Photos compare by file name and alt
 * text. Run after `content:seed` + `content:pull` on a fresh database.
 *
 *   bun scripts/verify-content.ts
 */
import { readFileSync } from "node:fs"
import path from "node:path"

import { aboutDefaults, contactDefaults, insightsDefaults } from "@/lib/content/pages"
import { articlesDefaults } from "@/lib/content/articles"
import { coverageDefaults, serviceAreasDefaults } from "@/lib/content/service-areas"
import { homeDefaults } from "@/lib/content/home"
import { imagesDefaults } from "@/lib/content/images"
import { landingPagesDefaults } from "@/lib/content/landing"
import { projectsDefaults, workPhotosDefaults } from "@/lib/content/projects"
import { reviewsDefaults } from "@/lib/content/reviews"
import { servicePagesDefaults } from "@/lib/content/services"
import { siteDefaults } from "@/lib/content/site"
import { townsDefaults } from "@/lib/content/towns"

const expected: Record<string, unknown> = {
  site: siteDefaults,
  photos: { ...imagesDefaults, workPhotos: workPhotosDefaults },
  home: homeDefaults,
  about: aboutDefaults,
  contact: contactDefaults,
  insights: insightsDefaults,
  serviceAreas: serviceAreasDefaults,
  coverage: coverageDefaults,
  services: servicePagesDefaults,
  towns: townsDefaults,
  projects: projectsDefaults,
  reviews: reviewsDefaults,
  articles: articlesDefaults,
  landing: landingPagesDefaults,
}

/** Photos (an ImageKey or an asset) reduce to "file|alt" so both sides compare */
function norm(v: unknown, key = ""): unknown {
  if (typeof v === "string" && key.toLowerCase().endsWith("image") && v in imagesDefaults) {
    v = imagesDefaults[v as keyof typeof imagesDefaults]
  }
  if (Array.isArray(v)) return v.map((x) => norm(x, key))
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>
    if (typeof o.src === "string" && "alt" in o) return `${path.basename(o.src)}|${o.alt}`
    return Object.fromEntries(
      Object.entries(o)
        .filter(([, x]) => x !== undefined && x !== false && !(Array.isArray(x) && x.length === 0))
        .map(([k, x]) => [k, norm(x, k)])
    )
  }
  return v
}

let problems = 0
function diff(a: unknown, b: unknown, at: string) {
  if (JSON.stringify(a) === JSON.stringify(b)) return
  if (a && b && typeof a === "object" && typeof b === "object") {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)]))
      diff((a as never)[k], (b as never)[k], `${at}.${k}`)
    return
  }
  problems++
  console.log(`  ${at}\n    expected: ${JSON.stringify(a)?.slice(0, 140)}\n    pulled:   ${JSON.stringify(b)?.slice(0, 140)}`)
}

for (const [file, want] of Object.entries(expected)) {
  const got = JSON.parse(readFileSync(`lib/content/cms/${file}.json`, "utf8"))
  diff(norm(want), norm(got), file)
}
// Uploaded files get a numeric suffix if a name repeats; flag that separately
console.log(problems ? `\n${problems} differences` : "Round trip OK: the CMS snapshot matches the defaults")
process.exit(problems ? 1 : 0)
