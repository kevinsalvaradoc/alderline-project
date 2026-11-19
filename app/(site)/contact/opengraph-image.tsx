import { ogContentType, ogImage, ogSize } from "@/lib/og/card"

export const alt = "Alderline Exteriors"
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return ogImage({
    eyebrow: "Request an estimate",
    title: "Let’s talk about your exterior.",
  })
}
