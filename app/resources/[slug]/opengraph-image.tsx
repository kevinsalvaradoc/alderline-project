import { ogContentType, ogImage, ogSize } from "@/lib/og/card"
import { getArticle } from "@/lib/content/articles"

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
  const a = getArticle(slug)
  return ogImage({
    eyebrow: a ? `${a.topic} guide` : "Guide",
    title: a?.title ?? "Homeowner guide",
  })
}
