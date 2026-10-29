import { coreServices } from "@/lib/content/site"
import { projects } from "@/lib/content/projects"
import { towns } from "@/lib/content/towns"
import { pageMetadata } from "@/lib/seo"
import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks"
import { ProjectsBrowser } from "@/components/site/projects-browser"
import { ServiceCards } from "@/components/site/service-cards"

/** Kept out of search until the first real project is published */
export const metadata = pageMetadata({
  title: "Projects | Roofing, Siding & Gutter Work | Alderline Exteriors",
  description:
    "Roofing, siding, gutter and storm restoration projects by Alderline Exteriors across Chicago and nearby suburbs, with before and after photos. Filter by service and town.",
  path: "/projects",
  noindex: projects.length === 0,
})

export default function ProjectsPage() {
  const hasProjects = projects.length > 0
  return (
    <>
      <PageHero
        crumbs={[{ name: "Projects", path: "/projects" }]}
        eyebrow="Our work"
        heading="Craftsmanship you can see."
        intro="Roofing, siding, gutter and storm restoration work across Chicago and the nearby suburbs, each with the town, the scope, the materials and before and after photos."
        image="estate"
        position="projects"
        actions={!hasProjects}
      />
      {hasProjects ? (
        <section className="shell py-20 md:py-28">
          <ProjectsBrowser
            projects={projects}
            services={coreServices.map((s) => ({
              value: s.id,
              label: s.name,
            }))}
            towns={towns.map((t) => ({ value: t.slug, label: t.name }))}
          />
        </section>
      ) : (
        <section className="shell py-24 md:py-32">
          <SectionHeading
            eyebrow="What we do"
            title="Explore our services."
            lead="Our project gallery is being photographed. In the meantime, see how we approach each kind of exterior work."
          />
          <div className="mt-14">
            <ServiceCards />
          </div>
        </section>
      )}
      <CtaBand position="projects_final" />
    </>
  )
}
