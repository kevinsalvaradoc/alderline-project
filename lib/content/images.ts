import type { ImageAsset, ImageKey } from "./types"

/**
 * TEMPORARY placeholder photography (Unsplash, see
 * public/images/placeholder/SOURCES.md). No people or crews, per brief
 * section 9. Replace every `placeholder: true` entry with the client's own
 * project photos as they arrive.
 */
export const images: Record<ImageKey, ImageAsset> = {
  hero: {
    src: "/images/placeholder/hero.jpg",
    alt: "Two-story house with a gray asphalt shingle roof, dormers and brick chimneys behind a lawn and mature trees",
    width: 2000,
    height: 1502,
    placeholder: true,
  },
  roofing: {
    src: "/images/placeholder/roofing.jpg",
    alt: "Close-up of dark gray architectural asphalt shingles in low sunlight",
    width: 2000,
    height: 1333,
    placeholder: true,
  },
  roofReplacement: {
    src: "/images/placeholder/roof-replacement.jpg",
    alt: "Rooflines of homes with new charcoal and brown asphalt shingles against a pale sky",
    width: 2000,
    height: 1180,
    placeholder: true,
  },
  roofRepair: {
    src: "/images/placeholder/roof-repair.jpg",
    alt: "Weathered shingle roof with two dormers and a brick chimney with flashing",
    width: 2000,
    height: 1335,
    placeholder: true,
  },
  flatRoofing: {
    src: "/images/placeholder/flat-roofing.jpg",
    alt: "White flat membrane roof with a parapet wall and roof drains, brick buildings behind",
    width: 2000,
    height: 1333,
    placeholder: true,
  },
  siding: {
    src: "/images/placeholder/siding.jpg",
    alt: "Two-story frame house with gray and charcoal lap siding and white trim",
    width: 2000,
    height: 1334,
    placeholder: true,
  },
  gutters: {
    src: "/images/placeholder/gutters.jpg",
    alt: "Rain running off a shingle roof into a white gutter and downspout",
    width: 2000,
    height: 1500,
    placeholder: true,
  },
  storm: {
    src: "/images/placeholder/storm.jpg",
    alt: "Dark storm clouds moving over a white house on open ground",
    width: 2000,
    height: 1364,
    placeholder: true,
  },
  about: {
    src: "/images/placeholder/about.jpg",
    alt: "Tree-lined residential street of older frame homes with porches and gabled roofs",
    width: 2000,
    height: 1333,
    placeholder: true,
  },
  contact: {
    src: "/images/placeholder/contact.jpg",
    alt: "Red brick house with a front-gabled covered porch and black gutters",
    width: 2000,
    height: 1324,
    placeholder: true,
  },
}
