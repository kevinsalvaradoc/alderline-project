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
  // Final revisions (17 Dec 2026): real Alderline photos for slots that must not repeat on a page
  homeRoofing: photos.garageRoof,
  homeSiding: photos.wrapBrick,
  sidingHero: photos.blueFinished,
  sidingInstall: photos.sidingDetail,
  sidingRepair: photos.shedBefore,
  projectsHero: photos.underlayment,
  // Final revisions (17 Dec 2026): licensed stock (sources in public/images/photos/SOURCES.md)
  roofRepairWork: {
    src: "/images/photos/roofer-sealing-shingle-roof-caulk-gun.jpg",
    alt: "A roofer in work boots and gloves applies sealant with a caulk gun to an asphalt shingle roof, with a safety rope across the shingles",
    width: 2400,
    height: 1320,
    placeholder: true,
  },
  guttersHero: {
    src: "/images/photos/house-roofline-brown-gutters-downspout.jpg",
    alt: "A two-story house with dark asphalt shingle roofs, brown gutters along the eaves and a downspout, with landscaped shrubs in front",
    width: 2400,
    height: 1599,
    placeholder: true,
  },
  gutterSeamless: {
    src: "/images/photos/white-gutter-run-shingle-roof-rain.jpg",
    alt: "A long white gutter runs along the edge of a gray shingle roof above a porch, with a downspout and rain falling past a blossoming tree",
    width: 2400,
    height: 1800,
    placeholder: true,
  },
  fascia: {
    src: "/images/photos/painted-fascia-rake-trim-gable-gutter.jpg",
    alt: "Painted fascia and rake trim boards along two gable roof edges where lap-sided walls meet, with a gutter end at the eave",
    width: 2400,
    height: 1599,
    placeholder: true,
  },
  soffit: {
    src: "/images/photos/vented-white-soffit-panels-eave.jpg",
    alt: "The underside of a roof overhang lined with white vented soffit panels",
    width: 2400,
    height: 1599,
    placeholder: true,
  },
  interiorRoom: {
    src: "/images/photos/finished-bedroom-tray-ceiling-hardwood.jpg",
    alt: "An empty, freshly painted bedroom with a white tray ceiling, ceiling fan, white baseboards and door trim, and light hardwood floors",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  ceilingRepair: {
    src: "/images/photos/water-damaged-collapsed-plaster-ceiling.jpg",
    alt: "A water-damaged ceiling where the plaster has fallen away, exposing the boards behind it, with brown staining across the surface",
    width: 2400,
    height: 1198,
    placeholder: true,
  },
  painting: {
    src: "/images/photos/paint-roller-fresh-white-wall.jpg",
    alt: "A hand rolls fresh white paint onto a wall, next to the unpainted section",
    width: 2400,
    height: 1800,
    placeholder: true,
  },
  flooring: {
    src: "/images/photos/measuring-marking-vinyl-plank-flooring.jpg",
    alt: "An installer kneeling on a partly laid light oak plank floor marks a plank with a pencil, with a mallet and plank offcut nearby",
    width: 2400,
    height: 1441,
    placeholder: true,
  },
  trimCarpentry: {
    src: "/images/photos/white-crown-molding-ceiling-detail.jpg",
    alt: "Close view of layered white crown molding where a ceiling meets a recessed section",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  gutterGuard: {
    src: "/images/photos/perforated-gutter-guard-leaves-shingle-roof.jpg",
    alt: "Perforated metal gutter guard panels on an aluminum gutter at the edge of an asphalt shingle roof, with dry leaves resting on the guard",
    width: 1280,
    height: 960,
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
