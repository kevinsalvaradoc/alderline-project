import type { MetadataRoute } from "next"

import { site } from "@/lib/content/site"
import { isIndexable } from "@/lib/seo"

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: { userAgent: "*", disallow: "/" } }
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/thank-you"] },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
