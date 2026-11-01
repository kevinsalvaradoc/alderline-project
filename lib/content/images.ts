import type { ImageAsset, ImageKey } from "./types"

/**
 * Licensed stock photography (Unsplash License, see
 * public/images/photos/SOURCES.md). No people or crews, per brief section 9.
 * Every `placeholder: true` entry is replaced with the client's own project
 * photos as they arrive. The flag is for editors only; nothing is shown to
 * visitors.
 */
export const images: Record<ImageKey, ImageAsset> = {
  hero: {
    src: "/images/photos/home-exterior-at-dusk-shingle-roof.jpg",
    alt: "Two-story home at dusk with warm lit windows, a dark shingle roof and stone path through the front garden",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  roofing: {
    src: "/images/photos/asphalt-shingle-roof-gable-detail.jpg",
    alt: "Charcoal architectural asphalt shingle roof with a trimmed gable vent at the peak",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  roofReplacement: {
    src: "/images/photos/cape-cod-home-new-dark-shingle-roof.jpg",
    alt: "Cape Cod style home with three dormers, a dark shingle roof and a front porch",
    width: 2400,
    height: 1607,
    placeholder: true,
  },
  roofRepair: {
    src: "/images/photos/rain-on-shingle-roof-eave.jpg",
    alt: "Rain running across asphalt shingles toward the roof edge",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  flatRoofing: {
    src: "/images/photos/commercial-flat-membrane-roofs-aerial.jpg",
    alt: "Aerial view of commercial buildings with white single-ply flat roofs and rooftop mechanical units",
    width: 2400,
    height: 1748,
    placeholder: true,
  },
  siding: {
    src: "/images/photos/white-colonial-lap-siding-black-shutters.jpg",
    alt: "White colonial home with lap siding, black shutters and dormers on the roof",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  gutters: {
    src: "/images/photos/seamless-gutter-downspout-modern-exterior.jpg",
    alt: "Dark seamless gutter and downspout running along the roof edge and fascia of a modern home with wood and charcoal siding",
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
  about: {
    src: "/images/photos/red-brick-home-chicago-style.jpg",
    alt: "Large red brick home with white trim, a green front door and mature trees",
    width: 2400,
    height: 1596,
    placeholder: true,
  },
  contact: {
    src: "/images/photos/victorian-home-mansard-roof.jpg",
    alt: "Gray Victorian home with a mansard roof, dormers and a wraparound porch",
    width: 2400,
    height: 1800,
    placeholder: true,
  },
  evening: {
    src: "/images/photos/brick-home-lit-at-night.jpg",
    alt: "Brick home at night with warm light in every window",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  dormer: {
    src: "/images/photos/dormer-and-chimney-shingle-roof.jpg",
    alt: "Shingle roof with a dormer window and chimney seen through autumn leaves",
    width: 2400,
    height: 1600,
    placeholder: true,
  },
  estate: {
    src: "/images/photos/victorian-home-mansard-roof.jpg",
    alt: "Gray Victorian home with a mansard roof, dormers and a wraparound porch",
    width: 2400,
    height: 1800,
    placeholder: true,
  },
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
  sidingVinyl: {
    src: "/images/photos/vinyl-lap-siding-window-trim.jpg",
    alt: "Pale blue horizontal lap siding around a white window with wide trim",
    width: 1800,
    height: 1200,
    placeholder: true,
  },
  sidingFiberCement: {
    src: "/images/photos/charcoal-lap-siding-corner-trim.jpg",
    alt: "Smooth charcoal lap siding meeting a white corner trim board",
    width: 1800,
    height: 1200,
    placeholder: true,
  },
  flatParapet: {
    src: "/images/photos/flat-membrane-roof-parapet.jpg",
    alt: "White flat membrane roof with a parapet wall and roof drains, brick buildings behind",
    width: 2000,
    height: 1333,
    placeholder: true,
  },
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
