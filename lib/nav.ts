import { coreServices } from "@/lib/content/site"
import { projects } from "@/lib/content/projects"
import type { ImageKey } from "@/lib/content/types"

const serviceImages: Record<string, ImageKey> = {
  roofing: "roofing",
  siding: "siding",
  gutters: "gutters",
  "storm-damage-restoration": "storm",
}

/**
 * Services menu, single level (brief v3): Roofing, Siding, Gutters, then
 * Interior Restoration as the supporting service. No submenus.
 */
export const serviceMenu = [
  ...coreServices
    .filter((s) => s.id !== "storm-damage-restoration")
    .map((s) => ({ ...s, image: serviceImages[s.id], children: [] as { name: string; href: string }[] })),
  {
    id: "interior-restoration",
    name: "Interior Restoration",
    href: "/interior-restoration",
    summary: "Repairs to ceilings, walls and finishes damaged by exterior water intrusion.",
    image: "interior" as ImageKey,
    children: [] as { name: string; href: string }[],
  },
]

/** Projects joins the menu as soon as the first real project is published */
export const primaryNav = [
  ...(projects.length ? [{ name: "Projects", href: "/projects" }] : []),
  { name: "Service Areas", href: "/service-areas" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]
