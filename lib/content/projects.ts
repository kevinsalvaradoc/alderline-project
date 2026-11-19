import { photos } from "./photos"
import type { ImageAsset, Project, ServiceId, TownSlug } from "./types"
import cms_projects from "./cms/projects.json"
import { photoLibrary } from "./images"

/**
 * Completed projects (brief section 3). Real work only, with the client's own
 * photos. Never fill this with stock imagery.
 *
 * To add a project, append an object shaped like this (photos go in
 * public/images/projects/<slug>/):
 *
 *   {
 *     slug: "roof-replacement-park-ridge-ranch",
 *     title: "Roof replacement on a Park Ridge ranch",
 *     town: "park-ridge-il",
 *     service: "roofing",
 *     completed: "June 2026",
 *     summary: "One sentence for the card.",
 *     description: ["What the homeowner needed.", "What we did and why."],
 *     cover: { src, alt, width, height },
 *     scope: ["Full tear-off", "Ice and water shield", "New ridge vent"],
 *     materials: ["Architectural asphalt shingles"],
 *     beforeAfter: [{ before: {...}, after: {...}, caption: "Front slope" }],
 *     gallery: [{...}, {...}],
 *     featured: true,
 *   }
 *
 * It then appears on /projects, gets its own page, shows on the home page if
 * featured, and is linked from its service and town pages.
 *
 * `town`, `completed`, `duration` and `challenges` are optional and left out
 * below: the client has not said where, when or how long yet, or what made
 * each job difficult. Each shows on the project page as soon as it is added. Add them once confirmed and the
 * project links to its town page automatically. Descriptions only state what
 * the photos show.
 */
export const projectsDefaults: Project[] = [
  {
    slug: "roof-replacement-tear-off-to-new-shingles",
    title: "Roof Replacement, Tear-Off to New Shingles",
    service: "roofing",
    propertyType: "Residential",
    summary:
      "A worn roof stripped to the wood deck and finished in new gray asphalt shingles, ridge cap and roof vents.",
    description: [
      "The old roofing came off down to the wood deck.",
      "The roof was then finished in new gray asphalt shingles, with a new ridge cap and roof vents. The two photos are the same roof from the same spot.",
    ],
    cover: photos.newRoof,
    scope: [
      "Tear-off down to the roof deck",
      "New asphalt shingles",
      "New ridge cap",
      "Roof vents",
    ],
    materials: ["Asphalt shingles"],
    beforeAfter: [
      {
        before: photos.tearOff,
        after: photos.newRoof,
        labels: ["Tear-off", "Finished"],
        caption: "Same roof, same angle: stripped to the deck, then finished.",
      },
    ],
    gallery: [],
    featured: true,
  },
  {
    slug: "sage-green-vinyl-siding-two-story-home",
    title: "Sage Green Vinyl Siding on a Two-Story Home",
    service: "siding",
    propertyType: "Residential",
    summary:
      "A two-story home re-sided in sage green vinyl, with crisp white trim around the windows.",
    description: [
      "This two-story home was re-sided in sage green vinyl siding.",
      "White trim frames the windows and doors against the darker siding. The gallery shows the work in progress and the finished walls.",
    ],
    cover: photos.sageHome,
    scope: ["Vinyl siding", "White window and door trim"],
    materials: ["Vinyl siding"],
    gallery: [photos.sageHome, photos.sageSide, photos.sageProgress],
    featured: true,
  },
  {
    slug: "backyard-garage-re-sided-in-vinyl",
    title: "Backyard Garage Re-Sided in Vinyl",
    service: "siding",
    propertyType: "Residential",
    summary:
      "A weathered backyard garage brought back with new vinyl siding and white trim.",
    description: [
      "The garage's old siding was worn and damaged.",
      "It now has new gray-green vinyl siding with white trim at the corners, windows and door.",
    ],
    cover: photos.shedAfter,
    scope: ["Vinyl siding", "White corner, window and door trim"],
    materials: ["Vinyl siding"],
    beforeAfter: [
      {
        before: photos.shedBefore,
        after: photos.shedAfter,
      },
    ],
    gallery: [],
    featured: true,
  },
  {
    slug: "blue-gray-vinyl-siding-two-story-home",
    title: "Blue-Gray Vinyl Siding on a Two-Story Home",
    service: "siding",
    propertyType: "Residential",
    summary:
      "A large two-story home wrapped and re-sided in blue-gray vinyl, shown mid-project and finished.",
    description: [
      "House wrap went on first, as the upper gable shows in the in-progress photo.",
      "The home was finished in blue-gray vinyl siding with white trim around the windows.",
    ],
    cover: photos.blueProgress,
    scope: ["House wrap", "Vinyl siding", "White window trim"],
    materials: ["Vinyl siding"],
    gallery: [photos.blueProgress, photos.blueFinished],
  },
  {
    slug: "flat-roof-brick-building",
    title: "Flat Roof on a Brick Building",
    service: "roofing",
    summary:
      "A flat roof on a brick building, finished around the rooftop air conditioning units and parapet edges.",
    description: [
      "A low-slope roof with several rooftop air conditioning units and a parapet along the edge.",
      "The finished roof is shown in daylight and at dusk.",
    ],
    cover: photos.flatRoof,
    scope: [],
    gallery: [photos.flatRoof, photos.flatRoofDusk],
  },
]

export const projects: Project[] =
  (cms_projects as unknown as Project[] | null) ?? projectsDefaults

/**
 * Real job-site photos that are not part of a documented project above.
 * Shown as a photo wall on /projects.
 */
export const workPhotosDefaults: { photo: ImageAsset; service: ServiceId }[] = [
  { photo: photos.ridgeSunset, service: "roofing" },
  { photo: photos.underlayment, service: "roofing" },
  { photo: photos.ridgeAerial, service: "roofing" },
  { photo: photos.flatRoofReflective, service: "roofing" },
  { photo: photos.graySunset, service: "roofing" },
  { photo: photos.garageSiding, service: "siding" },
  { photo: photos.sidingDetail, service: "siding" },
  { photo: photos.garageRoof, service: "roofing" },
  { photo: photos.wrapBrick, service: "siding" },
]

export const workPhotos: { photo: ImageAsset; service: ServiceId }[] =
  (photoLibrary?.workPhotos as typeof workPhotosDefaults | undefined) ??
  workPhotosDefaults

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function projectsByTown(town: TownSlug) {
  return projects.filter((p) => p.town === town)
}

export function projectsByService(service: ServiceId) {
  return projects.filter((p) => p.service === service)
}

export function featuredProjects() {
  const featured = projects.filter((p) => p.featured)
  return (featured.length ? featured : projects).slice(0, 6)
}

/** Every before/after pair across projects, newest project first */
export function beforeAfterPairs() {
  return projects.flatMap((p) =>
    (p.beforeAfter ?? []).map((pair) => ({ ...pair, project: p }))
  )
}
