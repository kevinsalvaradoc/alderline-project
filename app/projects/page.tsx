import { coreServices } from "@/lib/content/site"
import { projects, workPhotos } from "@/lib/content/projects"
import { towns } from "@/lib/content/towns"
import { pageMetadata } from "@/lib/seo"
import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks"
import { Gallery } from "@/components/site/gallery"
import { ProjectsBrowser } from "@/components/site/projects-browser"
import { ServiceCards } from "@/components/site/service-cards"

/** Kept out of search until the first real project is published */
export const metadata = pageMetadata({
  title: "Our Work | Roofing & Siding Projects | Alderline Exteriors",
  description:
    "Real roofing and siding projects by Alderline Exteriors in Chicago and nearby suburbs: before and after photos and job-site photos, no stock images.",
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
        heading="Real projects, from our own job sites."
        intro="Roofing and siding work by Alderline Exteriors, photographed on the job. Every photo on this page is ours, not stock."
        image="hero"
        position="projects"
        actions={!hasProjects}
      />
      {hasProjects ? (
        <section className="shell py-20 md:py-28">
          <ProjectsBrowser
            projects={projects}
            services={coreServices
              .filter((s) => projects.some((p) => p.service === s.id))
              .map((s) => ({ value: s.id, label: s.name }))}
            towns={towns
              .filter((t) => projects.some((p) => p.town === t.slug))
              .map((t) => ({ value: t.slug, label: t.name }))}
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
      {workPhotos.length ? (
        <section className="border-t border-line bg-surface">
          <div className="shell py-20 md:py-28">
            <SectionHeading
              eyebrow="On the job"
              title="More from our job sites."
              lead="Roofs and walls we have worked on, in progress and finished."
            />
            <div className="mt-12">
              <Gallery photos={workPhotos.map((w) => w.photo)} />
            </div>
          </div>
        </section>
      ) : null}
      <CtaBand position="projects_final" />
    </>
  )
}
