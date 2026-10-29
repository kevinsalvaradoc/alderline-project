import type { Project, ServiceId, TownSlug } from "./types"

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
 */
export const projects: Project[] = []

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
