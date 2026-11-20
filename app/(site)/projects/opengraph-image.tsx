import { ogContentType, ogImage, ogSize } from "@/lib/og/card"

export const alt = "Alderline Exteriors"
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return ogImage({
    eyebrow: "Our work",
    title: "Real projects, from our own job sites.",
  })
}
