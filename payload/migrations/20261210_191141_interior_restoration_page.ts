import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import { contentSeeded } from "../migration-helpers"
import path from "node:path"

import { Services } from "@/payload/collections/content"
import { toCms, type MediaResolver } from "@/payload/transform"

/*
 * Brief v2 (Dec 2026): adds the Interior Restoration service page (data only;
 * the enum value is added by 20261209_173428_interior_restoration_service).
 * Creates the page only if it does not exist yet. The hero photo is matched by
 * filename in the existing media library; nothing is uploaded here.
 * skipPublish: never triggers the Vercel deploy hook.
 */
const PHOTOS: Record<string, string> = { roofRepair: "/images/photos/rain-on-shingle-roof-eave.jpg" }

const PAGE: Record<string, unknown> = {

    path: "interior-restoration",
    serviceId: "interior-restoration",
    name: "Interior Restoration",
    seo: {
      title: "Interior Restoration After Roof Leaks in Chicago | Alderline Exteriors",
      description:
        "Repairs to ceilings, walls, insulation and finishes damaged by roof or exterior leaks in Chicago and nearby suburbs, once the source is resolved.",
    },
    cardSummary: "Repairs to ceilings, walls and finishes damaged by exterior water intrusion.",
    hero: {
      heading: "Interior Restoration After Roof Leaks",
      intro:
        "When water enters through a roof or exterior, ceilings, walls and interior finishes can be damaged. Alderline Exteriors helps restore affected areas once the source is resolved and the property is ready for repairs.",
      image: "roofRepair",
    },
    stops: ["Drywall & ceilings", "Insulation", "Painting", "Flooring & trim"],
    sections: [
      {
        heading: "Service scope",
        body: [
          "Drywall and ceilings; damaged insulation replacement; painting, flooring, trim and finish carpentry. We restore affected finishes and materials as defined in the written scope.",
        ],
      },
      {
        heading: "Our approach",
        body: [
          "Identify and address the source of water intrusion, assess the affected interior and confirm it is ready for reconstruction, then provide a clear scope for restoring damaged materials and finishes.",
        ],
      },
    ],
    benefits: [
      { title: "Source first", text: "The leak is identified and addressed before any interior work begins." },
      { title: "A written scope", text: "You know which materials and finishes will be restored before work starts." },
      { title: "One contact", text: "The same local team handles the exterior repair and the interior restoration." },
    ],
    faqs: [
      {
        question: "Do you fix the leak before repairing the interior?",
        answer:
          "Yes. We identify and address the source of water intrusion first, and confirm the area is ready for reconstruction before interior repairs begin.",
      },
      {
        question: "Do you offer water extraction or mold remediation?",
        answer:
          "No. We focus on repair and reconstruction after water intrusion. Emergency water extraction, mold remediation and hazardous materials are handled by specialists.",
      },
    ],
    cta: {
      title: "Have interior damage from a roof leak?",
      text: "Tell us what happened and we can discuss the next steps.",
    },
  }

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const existing = await payload.find({ collection: "services", where: { path: { equals: "interior-restoration" } }, limit: 1, overrideAccess: true, req })
  if (existing.docs.length) return
  const media: MediaResolver = async (ref) => {
    const src = typeof ref === "string" ? PHOTOS[ref] : (ref as { src?: string })?.src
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
  const data = await toCms(Services.fields, PAGE, media)
  await payload.create({ collection: "services", data: data as never, overrideAccess: true, context: { skipPublish: true }, req })
  payload.logger.info("[interior_restoration_page] created")
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: "services", where: { path: { equals: "interior-restoration" } }, overrideAccess: true, context: { skipPublish: true }, req })
}
