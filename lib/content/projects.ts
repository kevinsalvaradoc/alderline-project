import type { Project } from "./types"

/**
 * Projects are added by the client in Sanity with their own photos, town and
 * service (brief section 3, item 10). Empty until the first real project
 * photos arrive. Never fill this with stock imagery.
 */
export const projects: Project[] = []

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function projectsByTown(town: string) {
  return projects.filter((p) => p.town === town)
}
