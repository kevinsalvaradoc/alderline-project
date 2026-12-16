import type { Payload, PayloadRequest } from "payload"

/**
 * Data migrations upgrade content that already exists. On a fresh database
 * (before `content:seed`) there is nothing to upgrade, and seeding writes the
 * current defaults, so they skip. "Seeded" means the home page has its SEO
 * title, which the seed always sets.
 */
export async function contentSeeded(payload: Payload, req: PayloadRequest | undefined) {
  const home = (await payload.findGlobal({ slug: "home", depth: 0, overrideAccess: true, req })) as { seo?: { title?: string | null } }
  return Boolean(home?.seo?.title)
}
