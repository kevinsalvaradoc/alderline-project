import { coreServices } from "@/lib/content/site"
import { projects } from "@/lib/content/projects"
import type { ImageKey } from "@/lib/content/types"

export const roofingLinks = [
  { name: "Roof Replacement", href: "/roofing/roof-replacement" },
  { name: "Roof Repair", href: "/roofing/roof-repair" },
  { name: "Flat Roofing", href: "/roofing/flat-roofing" },
] as const

const serviceImages: Record<string, ImageKey> = {
  roofing: "roofing",
  siding: "siding",
  gutters: "gutters",
  "storm-damage-restoration": "storm",
}

/**
 * Services menu. A future Windows page slots in here (brief section 2)
 * without changing the header layout.
 */
export const serviceMenu = coreServices.map((s) => ({
  ...s,
  image: serviceImages[s.id],
  children: s.id === "roofing" ? roofingLinks : [],
}))

/** Projects joins the menu as soon as the first real project is published */
export const primaryNav = [
  ...(projects.length ? [{ name: "Projects", href: "/projects" }] : []),
  { name: "Service Areas", href: "/service-areas" },
  { name: "Resources", href: "/resources" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]
