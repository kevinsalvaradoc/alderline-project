import { coreServices } from "@/lib/content/site"

export const roofingLinks = [
  { name: "Roof Replacement", href: "/roofing/roof-replacement" },
  { name: "Roof Repair", href: "/roofing/roof-repair" },
  { name: "Flat Roofing", href: "/roofing/flat-roofing" },
] as const

/**
 * Services menu. A future Windows page slots in here (brief section 2)
 * without changing the header layout.
 */
export const serviceMenu = coreServices.map((s) => ({
  ...s,
  children: s.id === "roofing" ? roofingLinks : [],
}))

export const primaryNav = [
  { name: "Projects", href: "/projects" },
  { name: "Service Areas", href: "/service-areas" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const
