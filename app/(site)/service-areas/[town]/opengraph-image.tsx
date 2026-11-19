import { ogContentType, ogImage, ogSize } from "@/lib/og/card"
import { getTown } from "@/lib/content/towns"

export { generateStaticParams } from "./page"

export const alt = "Alderline Exteriors"
export const size = ogSize
export const contentType = ogContentType

export default async function Image({
  params,
}: {
  params: Promise<{ town: string }>
}) {
  const { town: slug } = await params
  const town = getTown(slug)
  return ogImage({
    eyebrow: `${town?.name ?? "Chicago"}, Illinois`,
    title: town?.heading ?? "Service areas",
  })
}
