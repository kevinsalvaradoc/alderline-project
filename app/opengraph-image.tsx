import { ogContentType, ogImage, ogSize } from "@/lib/og/card"

export const alt = "Alderline Exteriors"
export const size = ogSize
export const contentType = ogContentType

export default async function Image() {
  return ogImage({
    eyebrow: "Alderline Exteriors",
    title: "Roofing, Siding & Gutters. Built to a Higher Standard.",
  })
}
