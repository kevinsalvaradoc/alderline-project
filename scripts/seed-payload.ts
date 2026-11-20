/**
 * Seeds Payload with the site's current content (the defaults in
 * lib/content/), uploading every photo it references to the media library.
 *
 *   bun run content:seed            only creates what is missing
 *   bun run content:seed --force    also overwrites existing documents
 *
 * Without --force it never touches a document that already exists, so it is
 * safe to re-run after the client has started editing.
 */
import path from "node:path"

import config from "@payload-config"
import { getPayload } from "payload"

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
import type { ImageAsset, ImageKey } from "@/lib/content/types"
import { collectionSources, globalSources } from "@/payload/registry"
import { toCms, type MediaResolver } from "@/payload/transform"

const force = process.argv.includes("--force")
const payload = await getPayload({ config })
// A fresh object per call: Payload hooks write flags onto req.context (the
// storage plugin sets skipCloudStorage), and a shared object leaks them into
// later calls, so only the first photo ever reached Vercel Blob.
const context = () => ({ skipPublish: true })

const globalData: Record<string, unknown> = {
  site: siteDefaults,
  photos: { ...imagesDefaults, workPhotos: workPhotosDefaults },
  home: homeDefaults,
  about: aboutDefaults,
  contact: contactDefaults,
  insights: insightsDefaults,
  serviceAreas: serviceAreasDefaults,
  coverage: coverageDefaults,
}

const collectionData: Record<string, Record<string, unknown>[]> = {
  services: servicePagesDefaults,
  towns: townsDefaults,
  projects: projectsDefaults,
  reviews: reviewsDefaults,
  articles: articlesDefaults,
  landing: landingPagesDefaults,
}

/* Photos: one media document per file, matched by filename on re-runs */
const mediaIds = new Map<string, number | string>()
const media: MediaResolver = async (ref) => {
  const asset =
    typeof ref === "string" ? imagesDefaults[ref as ImageKey] : (ref as ImageAsset)
  if (!asset?.src) return null
  const filename = path.basename(asset.src)
  const cached = mediaIds.get(filename)
  if (cached) return cached
  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: filename } },
    limit: 1,
    overrideAccess: true,
  })
  const id =
    existing.docs[0]?.id ??
    (
      await payload.create({
        collection: "media",
        data: { alt: asset.alt, placeholder: Boolean(asset.placeholder) },
        filePath: path.join(process.cwd(), "public", asset.src),
        overrideAccess: true,
        context: context(),
      })
    ).id
  mediaIds.set(filename, id)
  return id
}

let created = 0
let updated = 0
let skipped = 0

for (const g of globalSources) {
  const current = await payload.findGlobal({ slug: g.slug, overrideAccess: true, depth: 0 })
  const isNew = !current?.updatedAt
  if (!isNew && !force) {
    skipped++
    continue
  }
  const data = await toCms(g.fields, globalData[g.file] as Record<string, unknown>, media)
  try {
    await payload.updateGlobal({ slug: g.slug, data: data as never, overrideAccess: true, context: context() })
  } catch (err) {
    console.error(`[seed] ${g.slug} failed:`, JSON.stringify((err as { data?: unknown }).data, null, 1))
    throw err
  }
  if (isNew) created++
  else updated++
  console.info(`[seed] ${isNew ? "created" : "updated"} global ${g.slug}`)
}

for (const c of collectionSources) {
  for (const item of collectionData[c.file]) {
    const data = await toCms(c.fields, item, media)
    const existing = c.key
      ? await payload.find({
          collection: c.slug,
          where: { [c.key]: { equals: item[c.key] } },
          limit: 1,
          overrideAccess: true,
          depth: 0,
        })
      : { docs: [] }
    const doc = existing.docs[0]
    if (doc && !force) {
      skipped++
      continue
    }
    if (doc) {
      await payload.update({ collection: c.slug, id: doc.id, data: data as never, overrideAccess: true, context: context() })
      updated++
    } else {
      // The data shape is checked by the field walker, not the generated types
      await payload.create({ collection: c.slug, data: data as never, overrideAccess: true, context: context() })
      created++
    }
    console.info(`[seed] ${doc ? "updated" : "created"} ${c.slug}: ${String(c.key ? item[c.key] : "")}`)
  }
}

console.info(
  `[seed] done: ${created} created, ${updated} updated, ${skipped} left as they were, ${mediaIds.size} photos`
)
process.exit(0)
