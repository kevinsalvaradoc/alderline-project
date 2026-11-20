import { ogContentType, ogImage, ogSize } from "@/lib/og/card"

export const alt = "Alderline Exteriors"
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return ogImage({
    eyebrow: "Privacy",
    title: "How we handle the information you share.",
  })
}
