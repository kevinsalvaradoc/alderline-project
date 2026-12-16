import { photos } from "./photos"
import type { ImageAsset, ImageKey, ImageRef } from "./types"
import cms_photos from "./cms/photos.json"

/**
 * Site imagery. Keys that point at `photos.*` are Alderline's own work
 * (lib/content/photos.ts). The rest is licensed stock (Unsplash License, see
 * public/images/photos/SOURCES.md), marked `placeholder: true`, used only where
 * no real photo exists yet (storm, gutters, roof repair, non-vinyl siding
 * materials) and never presented as Alderline's work.
 */
export const imagesDefaults: Record<ImageKey, ImageAsset> = {
  hero: photos.ridgeSunset,
  roofing: photos.ridgeAerial,
  roofReplacement: photos.newRoof,
  roofRepair: {
    src: "/images/photos/rain-on-shingle-roof-eave.jpg",
    alt: "Rain running across asphalt shingles toward the roof edge",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  flatRoofing: photos.flatRoof,
  siding: photos.sageHome,
  gutters: {
    src: "/images/photos/seamless-gutter-downspout-modern-exterior.jpg",
    alt: "Dark seamless gutter and downspout running along the roof edge and fascia of a modern home with wood and charcoal siding",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  interior: {
    src: "/images/photos/drywall-joint-compound-taping-knives.jpg",
    alt: "Hands holding a mud pan of joint compound and a taping knife while finishing an interior wall",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  storm: {
    src: "/images/photos/storm-clouds-over-house.jpg",
    alt: "Dark storm clouds moving over a white house on open ground",
    width: 2000,
    height: 1364,
    placeholder: true,
  },
  about: photos.sageProgress,
  contact: photos.garageSiding,
  evening: photos.graySunset,
  estate: photos.underlayment,
  stormDamage: {
    src: "/images/photos/storm-damaged-asphalt-shingles-missing-tabs.jpg",
    alt: "Asphalt shingle roof with a section of shingles torn away by wind, exposing the layer underneath",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  gutterDetail: {
    src: "/images/photos/gutter-and-downspout-roof-edge-detail.jpg",
    alt: "Seamless gutter at the roof edge with a white downspout elbow carrying water down the wall",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  gutterHome: {
    src: "/images/photos/white-gutter-system-brick-home.jpg",
    alt: "White gutters and downspout on a brick and stucco home, connected along the roof edge and fascia",
    width: 2400,
    height: 1355,
    placeholder: true,
  },
  sidingVinyl: photos.sageSide,
  sidingFiberCement: {
    src: "/images/photos/charcoal-lap-siding-corner-trim.jpg",
    alt: "Smooth charcoal lap siding meeting a white corner trim board",
    width: 1800,
    height: 1200,
    placeholder: true,
  },
  flatParapet: photos.flatRoofReflective,
  sidingWood: {
    src: "/images/photos/wood-lap-siding-gable.jpg",
    alt: "Stained wood lap siding on a house gable beneath the roof edge",
    width: 1800,
    height: 1350,
    placeholder: true,
  },
  sidingMetal: {
    src: "/images/photos/metal-panel-siding.jpg",
    alt: "White ribbed metal wall panels with exposed fasteners",
    width: 1800,
    height: 1202,
    placeholder: true,
  },
  sidingStone: {
    src: "/images/photos/stone-veneer-and-siding-home.jpg",
    alt: "Home with a stone veneer front, gray siding and wood front doors",
    width: 1800,
    height: 1200,
    placeholder: true,
  },
}

/** The Payload photo library: one optional photo per slot, plus the photo wall */
export type PhotoLibrary = Partial<Record<ImageKey, ImageAsset>> & {
  workPhotos?: { photo: ImageAsset; service: string }[]
}

export const photoLibrary = cms_photos as unknown as PhotoLibrary | null

/** Each slot uses the CMS photo when one is set, otherwise the default */
export const images: Record<ImageKey, ImageAsset> = Object.fromEntries(
  (Object.keys(imagesDefaults) as ImageKey[]).map((key) => [
    key,
    photoLibrary?.[key] ?? imagesDefaults[key],
  ])
) as Record<ImageKey, ImageAsset>

/** Resolves a photo slot name, or a photo chosen in the CMS, to the image */
export function imageOf(ref: ImageRef): ImageAsset {
  return typeof ref === "string" ? images[ref] : ref
}
