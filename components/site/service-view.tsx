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
import { Paragraphs, Text } from "./rich-text"
import { Assurance, Deliverables, ProofBlock } from "./sales-blocks"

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
  const proofSlug = page.sales?.proof?.projectSlug
  // The proof project already sits near the top; don't repeat it lower down
  const related = projectsByService(page.serviceId)
    .filter((p) => p.slug !== proofSlug)
    .slice(0, 3)
  // Roofing pages link to the other roofing pages; the hub links to all three
  const siblings = isChild
    ? roofingChildren.filter((c) => c.path !== page.path)
    : isHub
      ? roofingChildren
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
        stopsLabel={page.stopsLabel}
        position={page.serviceId}
        service={page.serviceId}
      />

      {/* ------------------------------------- A real result, near the top */}
      {page.sales?.proof ? <ProofBlock proof={page.sales.proof} /> : null}

      {/* ------------------------------------------------ Roofing hub cards */}
      {isHub ? (
        <section className="shell pt-24 md:pt-32">
          <SectionHeading
            eyebrow="Roofing services"
            title="Choose your roofing service."
            lead="Pitched roofs and flat roofs, homes and commercial buildings. Start with the service that fits what you need."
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
                    {c.cardSummary ?? c.hero.intro}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* ------------------------------------------------- Editorial lead */}
      {lead ? (
        <section className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Overview" title={lead.heading} />
            <Paragraphs
              items={lead.body}
              className="mt-8 max-w-[60ch] text-lg leading-relaxed text-ink-2 [&>p:first-child]:font-display [&>p:first-child]:text-[1.45rem] [&>p:first-child]:leading-snug [&>p:first-child]:text-ink"
            />
            {lead.image && lead.points?.length ? (
              <Photo
                image={lead.image}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="mt-10 aspect-[3/2]"
                reveal
              />
            ) : null}
          </div>
          <div>
            {lead.points?.length ? (
              <PointList items={lead.points} columns />
            ) : (
              <Photo
                image={lead.image ?? page.hero.image}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[4/3]"
                reveal
              />
            )}
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------- Side-by-side options */}
      {page.options ? (
        <section className="border-t border-line bg-surface">
          <div className="shell py-20 md:py-28">
            <SectionHeading
              eyebrow={page.options.eyebrow}
              title={page.options.heading}
              lead={page.options.intro}
            />
            <ul
              data-reveal-stagger
              className={cn(
                "mt-14 grid gap-6 md:grid-cols-2",
                page.options.items.length >= 3 && "lg:grid-cols-3"
              )}
            >
              {page.options.items.map((o) => (
                <li
                  key={o.title}
                  className="flex flex-col overflow-hidden rounded-xs border border-line bg-ground"
                >
                  {o.image ? (
                    <Photo
                      image={o.image}
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="aspect-[16/9] rounded-none"
                      reveal
                    />
                  ) : null}
                  <div className="flex flex-1 flex-col p-7 md:p-9">
                    <h3 className="font-display text-[1.75rem] leading-tight md:text-[2rem]">
                      {o.title}
                    </h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-ink-2">
                      <Text>{o.text}</Text>
                    </p>
                    {o.points?.length ? (
                      <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                        {o.points.map((pt) => (
                          <li
                            key={pt}
                            className="relative pl-6 text-[16px] leading-snug text-ink-2"
                          >
                            <span
                              aria-hidden
                              className="absolute top-[0.6em] left-0 h-px w-3 bg-brand"
                            />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
            {page.options.note ? (
              <p data-reveal className="mt-8 max-w-[70ch] text-[16px] leading-relaxed text-ink-2">
                <Text>{page.options.note}</Text>
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------ Options & materials */}
      {page.materials ? (
        <section className="on-night bg-night text-on-night">
          <div className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
            <div className="lg:sticky lg:top-36 lg:self-start">
              <SectionHeading
                onNight
                eyebrow={page.materials.eyebrow ?? "Options & materials"}
                title={page.materials.heading}
                lead={page.materials.intro}
              />
              {page.applications ? (
                <div data-reveal className="mt-10 border-t border-night-line pt-8">
                  <div className="grid gap-8 sm:grid-cols-2">
                    {(
                      [
                        [
                          page.applications.labels?.[0] ?? "Residential",
                          page.applications.residential,
                        ],
                        [
                          page.applications.labels?.[1] ?? "Commercial",
                          page.applications.commercial,
                        ],
                      ] as const
                    ).map(([label, items]) => (
                      <div key={label}>
                        <p className="eyebrow text-[11px] text-brand-light">
                          {label}
                        </p>
                        <ul className="mt-4 space-y-2.5">
                          {items.map((item) => (
                            <li
                              key={item}
                              className="relative pl-5 text-[16px] leading-snug text-on-night-2"
                            >
                              <span
                                aria-hidden
                                className="absolute top-[0.6em] left-0 h-px w-2.5 bg-brand-light"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  {page.applications.note ? (
                    <p className="mt-6 text-[15px] leading-relaxed text-on-night-2">
                      <Text>{page.applications.note}</Text>
                    </p>
                  ) : null}
                </div>
              ) : null}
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
                    <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-on-night/85">
                      <Text>{m.text}</Text>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ------------------------------------- What you receive, protection */}
      {page.sales?.deliverables ? (
        <Deliverables deliverables={page.sales.deliverables} />
      ) : null}
      {page.sales ? (
        <Assurance
          protection={page.sales.protection}
          unexpected={page.sales.unexpected}
        />
      ) : null}

      {/* ------------------------------------------------- Further sections */}
      {rest.length ? (
        <div className="shell space-y-20 py-20 md:space-y-28 md:py-28">
          {rest.map((section) => (
            <section
              key={section.heading}
              className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20"
            >
              <div className="lg:sticky lg:top-36 lg:self-start">
                <SectionHeading title={section.heading} />
                {section.image ? (
                  <Photo
                    image={section.image}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="mt-10 aspect-[3/2]"
                    reveal
                  />
                ) : null}
              </div>
              <div data-reveal className="lg:pt-2">
                <Paragraphs
                  items={section.body}
                  className="max-w-[64ch] text-lg leading-relaxed text-ink-2"
                />
                {section.points?.length ? (
                  <NumberedPoints
                    items={section.points}
                    columns={2}
                    className="mt-12 gap-y-10"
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
          <div className="shell py-20 md:py-28">
            <SectionHeading
              eyebrow="What you get"
              title={`The benefits of doing ${page.name.toLowerCase()} right.`}
            />
            <NumberedPoints items={page.benefits} className="mt-12" />
          </div>
        </section>
      ) : null}

      {/* ----------------------------------------------------------- Process */}
      {page.process?.length ? (
        <section className="on-night bg-night text-on-night">
          <div className="shell grid gap-16 py-20 md:py-28 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
            <div className="lg:sticky lg:top-36 lg:self-start">
              <SectionHeading
                onNight
                eyebrow="How we install"
                title={page.processHeading?.title ?? "Every step, before it happens."}
                lead={
                  page.processHeading?.lead ??
                  "You know what happens next, who is on site and what you are approving, from the first visit to the final walkthrough."
                }
              />
            </div>
            <ProcessLine steps={page.process} onNight />
          </div>
        </section>
      ) : null}

      {/* -------------------------------------------- The Alderline difference */}
      {page.difference?.length ? (
        <section className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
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
        <FaqList faqs={page.faqs} title={page.faqTitle} />
      </div>

      <ServiceLinks
        name={page.name}
        links={[
          ...siblings.map((x) => ({ name: x.name, href: `/${x.path}` })),
          ...coreServices
            .filter((x) => x.id !== page.serviceId)
            .map((x) => ({ name: x.name, href: x.href })),
        ]}
      />

      <CtaBand
        position={`${page.serviceId}_final`}
        title={page.cta?.title}
        text={page.cta?.text}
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

/** Town links and related service links, at the end of every service page */
export function ServiceLinks({
  name,
  links,
}: {
  name: string
  links: { name: string; href: string }[]
}) {
  return (
    <section className="border-t border-line bg-surface">
      <div className="shell grid gap-16 py-20 md:py-24 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <Eyebrow>{`${name} near you`}</Eyebrow>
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
            {links.map((l) => (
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
  )
}
