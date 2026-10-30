import type { Metadata } from "next"

import type { Seo } from "@/lib/content/types"

/**
 * Indexing (brief section 8). A page is indexable only on a Vercel production
 * build whose production domain is the real business domain. That keeps
 * preview links, local builds and the temporary *.vercel.app address out of
 * Google. Vercel sets VERCEL_PROJECT_PRODUCTION_URL to the custom domain once
 * it is connected; redeploy after connecting the domain.
 * SITE_INDEXABLE=true|false overrides the rule.
 */
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? ""
export const isIndexable =
  process.env.SITE_INDEXABLE === "true" ||
  (process.env.SITE_INDEXABLE !== "false" &&
    process.env.VERCEL_ENV === "production" &&
    productionHost !== "" &&
    !productionHost.endsWith(".vercel.app"))

type PageMetaInput = Seo & {
  path: string
  noindex?: boolean
  /** Social preview image (defaults to the route's opengraph-image) */
  image?: string
}

export function pageMetadata({
  title,
  description,
  path,
  noindex,
  image,
}: PageMetaInput): Metadata {
  const url = path === "/" ? "/" : `/${path.replace(/^\//, "")}`
  const images = image ? [{ url: image, width: 1200, height: 630 }] : undefined
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, ...(images ? { images } : {}) },
    twitter: { title, description, ...(images ? { images } : {}) },
    robots:
      noindex || !isIndexable ? { index: false, follow: !noindex } : undefined,
  }
}

/** Strips [client placeholder] fragments so they never reach meta tags or schema. */
export function stripPending(text: string) {
  text = text.replace(/\{([^}]+)\}\(\/[^)]*\)/g, "$1")
  return text.replace(/\s*\[[^\]]*\]\s*/g, " ").trim()
}
