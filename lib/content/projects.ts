import { images } from "./images"
import type { Project } from "./types"

/**
 * Projects are added by the client in Sanity with their own photos, town and
 * service (brief section 3, item 10). Empty until the first real project
 * photos arrive. Never fill this with stock imagery.
 */
export const projects: Project[] = []

/**
 * EXAMPLE projects so the gallery can be reviewed before the client's photos
 * arrive. Licensed stock photos, excluded from the sitemap and noindex. They
 * disappear as soon as one real project is added, or when
 * HIDE_SAMPLE_PROJECTS=true. Delete this list once real projects exist.
 */
const sampleProjects: Project[] = [
  {
    slug: "example-roof-replacement-park-ridge",
    title: "Asphalt shingle roof replacement",
    town: "park-ridge-il",
    service: "roofing",
    completed: "",
    summary:
      "How a full roof replacement will be shown here: the scope, the details that matter, and photos from start to finish.",
    description: [
      "A real project page will describe the home, what the inspection found and why replacement was the right call over repair.",
      "It will then walk through the scope: tear-off, deck check, ice and water protection at the eaves and valleys, new flashing, ventilation and the finished roof, with photos at each stage.",
    ],
    photos: [images.roofReplacement, images.roofing, images.hero],
    sample: true,
  },
  {
    slug: "example-flat-roof-chicago",
    title: "Flat roof on a two-flat",
    town: "chicago-il",
    service: "roofing",
    completed: "",
    summary:
      "An example of how a low-slope roof project on the northwest side will be presented.",
    description: [
      "Flat roofs on two-flats and garages are common around the office. A real entry will cover the existing roof, drainage and parapet details, and the system installed.",
    ],
    photos: [images.flatRoofing, images.about],
    sample: true,
  },
  {
    slug: "example-siding-skokie",
    title: "Siding replacement",
    town: "skokie-il",
    service: "siding",
    completed: "",
    summary:
      "An example of a siding project page: before and after photos, material and trim details.",
    description: [
      "A real siding project will show the house before, the weather barrier and trim work, and the finished walls, with the material and color noted.",
    ],
    photos: [images.siding, images.contact],
    sample: true,
  },
  {
    slug: "example-seamless-gutters-des-plaines",
    title: "Seamless gutters and downspouts",
    town: "des-plaines-il",
    service: "gutters",
    completed: "",
    summary:
      "An example of a gutter project: sizing, downspout placement and where the water now goes.",
    description: [
      "A real gutter project will explain the drainage problem, the gutter and downspout layout chosen, and photos of the finished system in the rain where possible.",
    ],
    photos: [images.gutters, images.hero],
    sample: true,
  },
  {
    slug: "example-storm-repair-norridge",
    title: "Storm damage inspection and repair",
    town: "norridge-il",
    service: "storm-damage-restoration",
    completed: "",
    summary:
      "An example of a storm project: the documented damage and the completed repair.",
    description: [
      "A real storm project will show the damage documented at inspection, the scope agreed with the homeowner, and the finished repair.",
    ],
    photos: [images.storm, images.roofRepair],
    sample: true,
  },
  {
    slug: "example-roof-repair-chicago",
    title: "Chimney flashing repair",
    town: "chicago-il",
    service: "roofing",
    completed: "",
    summary:
      "An example of a targeted repair: finding the leak source and fixing it without replacing the roof.",
    description: [
      "A real repair project will show where the water was getting in, the flashing or shingle work done, and the result.",
    ],
    photos: [images.roofRepair, images.roofing],
    sample: true,
  },
]

const showSamples =
  process.env.HIDE_SAMPLE_PROJECTS !== "true" && projects.length === 0

/** Projects shown in the /projects gallery: real ones, or examples until the first one exists */
export const galleryProjects: Project[] = showSamples
  ? sampleProjects
  : projects

export function getProject(slug: string) {
  return galleryProjects.find((p) => p.slug === slug)
}

/** Real projects only (home page, town pages, sitemap) */
export function projectsByTown(town: string) {
  return projects.filter((p) => p.town === town)
}
