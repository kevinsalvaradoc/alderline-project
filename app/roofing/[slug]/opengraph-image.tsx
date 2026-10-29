import { ogContentType, ogImage, ogSize } from "@/lib/og/card"
import { getServicePage } from "@/lib/content/services"

export { generateStaticParams } from "./page"

export const alt = "Alderline Exteriors"
export const size = ogSize
export const contentType = ogContentType

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = getServicePage(`roofing/${slug}`)
  return ogImage({ eyebrow: "Roofing", title: page?.hero.heading ?? "Roofing" })
}
