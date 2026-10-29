import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { coreServices } from "@/lib/content/site"
import { roofingChildren } from "@/lib/content/services"
import { projectsByService } from "@/lib/content/projects"
import { towns } from "@/lib/content/towns"
import type { ServicePage } from "@/lib/content/types"
import { serviceSchema } from "@/lib/schema"
import {
  CtaBand,
  Eyebrow,
  FaqList,
  NumberedPoints,
  PageHero,
  Photo,
  PointList,
  ProcessLine,
  SectionHeading,
  type Crumb,
} from "./blocks"
import { FeaturedProjects } from "./featured-projects"
import { JsonLd } from "./json-ld"
import { Paragraphs } from "./rich-text"

export function ServiceView({ page }: { page: ServicePage }) {
  const isHub = page.path === "roofing"
  const isChild = page.path.startsWith("roofing/")
  const crumbs: Crumb[] = isChild
    ? [
        { name: "Roofing", path: "/roofing" },
        { name: page.name, path: `/${page.path}` },
      ]
    : [{ name: page.name, path: `/${page.path}` }]
  const [lead, ...rest] = page.sections
  const related = projectsByService(page.serviceId).slice(0, 3)
  const siblings = isChild
    ? roofingChildren.filter((c) => c.path !== page.path)
    : []

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={isChild ? "Roofing" : "Alderline Exteriors"}
        heading={page.hero.heading}
        intro={page.hero.intro}
        image={page.hero.image}
        stops={page.stops}
        position={page.serviceId}
        service={page.serviceId}
      />

      {/* ------------------------------------------------ Roofing hub cards */}
      {isHub ? (
        <section className="shell pt-24 md:pt-32">
          <SectionHeading
            eyebrow="Roofing services"
            title="Choose your roofing service."
          />
          <ul data-reveal-stagger className="mt-14 grid gap-6 md:grid-cols-3">
            {roofingChildren.map((c) => (
              <li key={c.path}>
                <Link href={`/${c.path}`} className="group block">
                  <Photo
                    image={c.hero.image}
                    sizes="(min-width: 768px) 32vw, 100vw"
                    className="aspect-[4/5]"
                    zoom
                  />
                  <span className="mt-6 flex items-center justify-between gap-4">
                    <span className="font-display text-[1.9rem] leading-tight">
                      {c.name}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 text-brand-ink transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                  <span className="mt-2 block leading-relaxed text-ink-2">
                    {c.hero.intro}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* ------------------------------------------------- Editorial lead */}
      {lead ? (
        <section className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Overview" title={lead.heading} />
            <Paragraphs
              items={lead.body}
              className="mt-8 max-w-[60ch] text-lg leading-relaxed text-ink-2 [&>p:first-child]:font-display [&>p:first-child]:text-[1.45rem] [&>p:first-child]:leading-snug [&>p:first-child]:text-ink"
            />
          </div>
          <div>
            {lead.points?.length ? (
              <PointList items={lead.points} columns />
            ) : (
              <Photo
                image={page.hero.image}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[4/3]"
                reveal
              />
            )}
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------ Options & materials */}
      {page.materials ? (
        <section className="on-night bg-night text-on-night">
          <div className="shell grid gap-14 py-24 md:py-32 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
            <div className="lg:sticky lg:top-36 lg:self-start">
              <SectionHeading
                onNight
                eyebrow="Options & materials"
                title={page.materials.heading}
                lead={page.materials.intro}
              />
            </div>
            <ol data-stack className="grid gap-6">
              {page.materials.items.map((m, i) => (
                <li
                  key={m.title}
                  className="lg:sticky"
                  style={{ top: `calc(8rem + ${i * 1.25}rem)` }}
                >
                  <div className="origin-top rounded-xs border border-night-line bg-night-2 p-8 md:p-10">
                    <div className="flex items-baseline justify-between gap-6">
                      <h3 className="font-display text-[1.75rem] leading-tight md:text-[2.1rem]">
                        {m.title}
                      </h3>
                      <span className="font-display text-brand-light tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-on-night-2">
                      {m.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------- Further sections */}
      {rest.length ? (
        <div className="shell space-y-24 py-24 md:space-y-32 md:py-32">
          {rest.map((section) => (
            <section
              key={section.heading}
              className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20"
            >
              <SectionHeading
                title={section.heading}
                className="lg:sticky lg:top-36 lg:self-start"
              />
              <div data-reveal>
                <Paragraphs
                  items={section.body}
                  className="max-w-[64ch] text-lg leading-relaxed text-ink-2"
                />
                {section.points?.length ? (
                  <PointList
                    items={section.points}
                    columns
                    className="mt-12"
                  />
                ) : null}
              </div>
            </section>
          ))}
        </div>
      ) : null}

      {/* ---------------------------------------------------------- Benefits */}
      {page.benefits?.length ? (
        <section className="bg-surface">
          <div className="shell py-24 md:py-32">
            <SectionHeading
              eyebrow="What you get"
              title={`The benefits of doing ${page.name.toLowerCase()} right.`}
            />
            <NumberedPoints items={page.benefits} className="mt-16" />
          </div>
        </section>
      ) : null}

      {/* ----------------------------------------------------------- Process */}
      {page.process?.length ? (
        <section className="on-night bg-night text-on-night">
          <div className="shell grid gap-16 py-24 md:py-32 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
            <div className="lg:sticky lg:top-36 lg:self-start">
              <SectionHeading
                onNight
                eyebrow="How we install"
                title="Every step, before it happens."
                lead="You know what happens next, who is on site and what you are approving, from the first visit to the final walkthrough."
              />
            </div>
            <ProcessLine steps={page.process} onNight />
          </div>
        </section>
      ) : null}

      {/* -------------------------------------------- The Alderline difference */}
      {page.difference?.length ? (
        <section className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow="The Alderline difference"
            title="What we do differently on this kind of job."
            className="lg:sticky lg:top-36 lg:self-start"
          />
          <NumberedPoints items={page.difference} columns={2} />
        </section>
      ) : null}

      {/* -------------------------------------------------- Related projects */}
      {related.length ? (
        <section className="on-night bg-night text-on-night">
          <div className="shell py-24 md:py-28">
            <SectionHeading
              onNight
              eyebrow="Our work"
              title={`Recent ${coreServices.find((s) => s.id === page.serviceId)?.name.toLowerCase()} projects.`}
            />
            <FeaturedProjects projects={related} className="mt-12" />
          </div>
        </section>
      ) : null}

      <div className={cn(page.difference?.length && "border-t border-line")}>
        <FaqList faqs={page.faqs} />
      </div>

      {/* ------------------------------------------- Siblings and near you */}
      <section className="border-t border-line bg-surface">
        <div className="shell grid gap-16 py-20 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <Eyebrow>{`${page.name} near you`}</Eyebrow>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ink-2">
              Chicago&apos;s north and northwest side and the suburbs next door.
              Pick your town for local notes on housing, weather and permits.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6">
              {towns.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/service-areas/${t.slug}`}
                    className="group flex min-h-12 items-center justify-between border-b border-line text-[15px] transition-colors hover:text-brand-ink"
                  >
                    {t.name}, IL
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 text-brand-ink opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <Eyebrow>Related services</Eyebrow>
            <ul className="mt-8 border-t border-line">
              {[
                ...siblings.map((s) => ({
                  name: s.name,
                  href: `/${s.path}`,
                })),
                ...coreServices
                  .filter((s) => s.id !== page.serviceId)
                  .map((s) => ({ name: s.name, href: s.href })),
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex min-h-16 items-center justify-between border-b border-line font-display text-[1.4rem] transition-colors hover:text-brand-ink"
                  >
                    {l.name}
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 text-brand-ink transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        position={`${page.serviceId}_final`}
        service={page.serviceId}
      />

      <JsonLd
        data={serviceSchema({
          name: page.name,
          description: page.seo.description,
          path: `/${page.path}`,
        })}
      />
    </>
  )
}
