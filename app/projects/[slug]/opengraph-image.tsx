import { ogContentType, ogImage, ogSize } from "@/lib/og/card"
import { getProject } from "@/lib/content/projects"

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
  const p = getProject(slug)
  return ogImage({ eyebrow: "Project", title: p?.title ?? "Project" })
}
