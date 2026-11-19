/**
 * Writes the Payload content snapshot the site is built from
 * (lib/content/cms/*.json). Runs in `vercel-build` before `next build`.
 *
 *   bun run content:pull
 *
 * - No DATABASE_URI: writes null everywhere, so the build uses the defaults.
 * - Database empty (not seeded yet): same.
 * - Database configured but unreachable: fails, so a build never silently
 *   replaces the client's edits with the defaults.
 */
import { writeFile } from "node:fs/promises"
import path from "node:path"

import config from "@payload-config"
import { getPayload } from "payload"

import { collectionSources, globalSources } from "@/payload/registry"
import { fromCms } from "@/payload/transform"

const dir = path.join(process.cwd(), "lib/content/cms")
const write = (file: string, data: unknown) =>
  writeFile(path.join(dir, `${file}.json`), `${JSON.stringify(data, null, 2)}\n`)

const files = [...globalSources.map((g) => g.file), ...collectionSources.map((c) => c.file)]

async function buildFromDefaults(reason: string) {
  console.info(`[content] ${reason}: building from the defaults in lib/content/`)
  await Promise.all(files.map((f) => write(f, null)))
  process.exit(0)
}

if (!process.env.DATABASE_URI && !process.env.DATABASE_URL)
  await buildFromDefaults("No DATABASE_URI or DATABASE_URL")

const payload = await getPayload({ config })

const { totalDocs } = await payload.count({ collection: "services", overrideAccess: true })
if (totalDocs === 0) await buildFromDefaults("Payload has no content yet (run content:seed)")

for (const g of globalSources) {
  const doc = await payload.findGlobal({ slug: g.slug, depth: 2, overrideAccess: true })
  await write(g.file, fromCms(g.fields, doc as unknown as Record<string, unknown>))
}

for (const c of collectionSources) {
  const { docs } = await payload.find({
    collection: c.slug,
    pagination: false,
    sort: "_order",
    depth: 2,
    overrideAccess: true,
  })
  await write(
    c.file,
    docs.map((d) => fromCms(c.fields, d as unknown as Record<string, unknown>))
  )
  console.info(`[content] ${c.slug}: ${docs.length}`)
}

console.info("[content] Snapshot written to lib/content/cms/")
process.exit(0)
