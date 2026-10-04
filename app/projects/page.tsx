import { Camera } from "@phosphor-icons/react/dist/ssr"

import { coreServices } from "@/lib/content/site"
import { galleryProjects } from "@/lib/content/projects"
import { towns } from "@/lib/content/towns"
import { pageMetadata } from "@/lib/seo"
import { CtaBand, PageHero } from "@/components/site/blocks"
import { ProjectsBrowser } from "@/components/site/projects-browser"

export const metadata = pageMetadata({
  title: "Projects | Roofing, Siding & Gutter Work | Alderline",
  description:
    "Roofing, siding, gutter and storm restoration projects by Alderline Exteriors on Chicago's northwest side and nearby suburbs. Filter by service and town.",
  path: "/projects",
})

function EmptyProjects() {
  return (
    <div className="grid gap-10 rounded-lg border border-dashed border-line-strong bg-surface p-8 md:grid-cols-[auto_1fr] md:p-12">
      <span className="grid size-14 place-items-center rounded-md bg-blue-tint text-link">
        <Camera weight="bold" className="size-7" aria-hidden />
      </span>
      <div>
        <h2 className="font-display text-2xl font-semibold">
          First projects are being photographed
        </h2>
        <p className="mt-3 max-w-[60ch] leading-relaxed text-ink-2">
          Alderline is a new company, so this page shows only real work, with
          real photos. Each project gets its own page with the town, the service
          and what was done. You will be able to filter by service and by town.
        </p>
      </div>
    </div>
  )
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Projects", path: "/projects" }]}
        heading="Projects"
        intro="Roofing, siding, gutter and storm restoration work across Chicago's northwest side and nearby suburbs."
        position="projects"
      />
      <section className="shell py-16 md:py-24">
        <ProjectsBrowser
          projects={galleryProjects}
          services={coreServices.map((s) => ({ value: s.id, label: s.name }))}
          towns={towns.map((t) => ({ value: t.slug, label: t.name }))}
          empty={<EmptyProjects />}
        />
      </section>
      <CtaBand position="projects_final" />
    </>
  )
}
