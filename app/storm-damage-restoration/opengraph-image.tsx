import { ogContentType, ogImage, ogSize } from "@/lib/og/card"
import { getServicePage } from "@/lib/content/services"

export const alt = "Alderline Exteriors"
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  const page = getServicePage("storm-damage-restoration")!
  return ogImage({ eyebrow: "Alderline Exteriors", title: page.hero.heading })
}
