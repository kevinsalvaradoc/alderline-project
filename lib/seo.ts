import type { Metadata } from "next"

import type { Seo } from "@/lib/content/types"

/**
 * Only production gets indexed (brief section 8). Vercel sets VERCEL_ENV;
 * anything else (preview, local) is noindex.
 */
export const isIndexable = process.env.VERCEL_ENV === "production"

type PageMetaInput = Seo & {
  path: string
  noindex?: boolean
}

export function pageMetadata({
  title,
  description,
  path,
  noindex,
}: PageMetaInput): Metadata {
  const url = path === "/" ? "/" : `/${path.replace(/^\//, "")}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
    twitter: { title, description },
    robots:
      noindex || !isIndexable ? { index: false, follow: !noindex } : undefined,
  }
}

/** Strips [client placeholder] fragments so they never reach meta tags or schema. */
export function stripPending(text: string) {
  return text.replace(/\s*\[[^\]]*\]\s*/g, " ").trim()
}
