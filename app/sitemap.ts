import type { MetadataRoute } from "next"

import { site } from "@/lib/content/site"
import { servicePages } from "@/lib/content/services"
import { towns } from "@/lib/content/towns"
import { projects } from "@/lib/content/projects"
import { articles } from "@/lib/content/articles"
import { publishedReviews } from "@/lib/content/reviews"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    ...servicePages.map((p) => `/${p.path}`),
    ...(projects.length ? ["/projects"] : []),
    ...projects.map((p) => `/projects/${p.slug}`),
    "/resources",
    ...articles.map((a) => `/resources/${a.slug}`),
    "/contact",
    "/service-areas",
    ...towns.map((t) => `/service-areas/${t.slug}`),
    "/privacy-policy",
    ...(publishedReviews().length ? ["/reviews"] : []),
  ]
  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
  }))
}
