import Link from "next/link"
import { ArrowRight, Info, Scales } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import type { ServicePage } from "@/lib/content/types"
import { serviceSchema } from "@/lib/schema"
import {
  CtaBand,
  FaqList,
  NumberedPoints,
  PageHero,
  Photo,
  ProcessLine,
  SectionHeading,
} from "./blocks"
import { EstimateLink } from "./cta"
import { JsonLd } from "./json-ld"
import { ServiceLinks } from "./service-view"

const relatedLinks = [
  { name: "Roofing", href: "/roofing" },
  { name: "Roof Repair", href: "/roofing/roof-repair" },
  { name: "Roof Replacement", href: "/roofing/roof-replacement" },
  { name: "Flat Roofing", href: "/roofing/flat-roofing" },
  { name: "Siding", href: "/siding" },
  { name: "Gutters", href: "/gutters" },
]

/** Service pages each restored system links to */
const restoreLinks: Record<string, string> = {
  "Roofing Damage": "/roofing/roof-repair",
  "Siding Damage": "/siding",
  "Gutter Damage": "/gutters",
}

/**
 * Storm Damage & Restoration. Same visual system as the other service pages,
 * with the sections the client specified (Oct 2026): what we restore, types of
 * damage, the assessment, documentation (kept apart from insurance
 * decisions), what to do after a storm, repair versus replacement, process,
 * the Alderline difference, FAQ, related services and areas.
 */
export function StormView({ page }: { page: ServicePage }) {
  const storm = page.storm
  if (!storm) return null
  const section = "shell py-20 md:py-28"

  return (
    <>
      <PageHero
        crumbs={[{ name: page.name, path: `/${page.path}` }]}
        eyebrow="Residential & commercial"
        heading={page.hero.heading}
        intro={page.hero.intro}
        image={page.hero.image}
        stops={page.stops}
        position={page.serviceId}
        service={page.serviceId}
      />

      {/* -------------------------------------------------- What we restore */}
      {page.materials ? (
        <section>
          <div
            className={cn(
              section,
              "grid gap-14 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20"
            )}
          >
            <div className="lg:sticky lg:top-36 lg:self-start">
              <SectionHeading
                eyebrow="What we restore"
                title={page.materials.heading}
                lead={page.materials.intro}
              />
              <div
                data-reveal
                className="mt-10 grid gap-8 border-t border-line-strong pt-8 sm:grid-cols-2"
              >
                {(
                  [
                    ["Residential", page.applications?.residential ?? []],
                    ["Commercial", page.applications?.commercial ?? []],
                  ] as const
                ).map(([label, items]) => (
                  <div key={label}>
                    <p className="eyebrow text-[11px] text-brand-ink">{label}</p>
                    <ul className="mt-4 space-y-2.5">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="relative pl-5 text-[16px] leading-snug text-ink-2"
                        >
                          <span
                            aria-hidden
                            className="absolute top-[0.6em] left-0 h-px w-2.5 bg-brand"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <ol data-stack className="grid gap-6">
              {page.materials.items.map((m, i) => (
                <li
                  key={m.title}
                  className="lg:sticky"
                  style={{ top: `calc(8rem + ${i * 1.25}rem)` }}
                >
                  <div className="on-night origin-top rounded-xs border border-night-line bg-night p-8 text-on-night shadow-[0_30px_60px_-40px_rgba(8,19,42,0.7)] md:p-10">
                    <div className="flex items-baseline justify-between gap-6">
                      <h3 className="font-display text-[1.85rem] leading-tight md:text-[2.2rem]">
                        {m.title}
                      </h3>
                      <span className="font-display text-brand-light tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-on-night-2 md:text-lg">
                      {m.text}
                    </p>
                    {restoreLinks[m.title] ? (
                      <Link
                        href={restoreLinks[m.title]}
                        className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-brand-light"
                      >
                        Learn more
                        <ArrowRight
                          aria-hidden
                          className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                        />
                      </Link>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------ Types of damage */}
      <section className="bg-surface">
        <div
          className={cn(
            section,
            "grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20"
          )}
        >
          <SectionHeading
            eyebrow="Common types of damage"
            title={storm.damageTypes.heading}
            lead={storm.damageTypes.lead}
            className="lg:sticky lg:top-36 lg:self-start"
          />
          <NumberedPoints items={storm.damageTypes.items} columns={2} />
        </div>
      </section>

      {/* ----------------------------------------------------- Assessment */}
      <section className="on-night overflow-hidden bg-night text-on-night">
        <div className={section}>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
            <SectionHeading
              onNight
              eyebrow="Storm damage inspections"
              title={storm.assessment.heading}
            />
            <p
              data-reveal
              className="max-w-[58ch] text-lg leading-relaxed text-on-night-2"
            >
              {storm.assessment.body}
            </p>
          </div>
          <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
            <Photo
              image="flatRoofing"
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="aspect-[4/3] lg:aspect-[4/5] lg:self-start"
              reveal
            />
            <div>
              <NumberedPoints
                items={storm.assessment.items}
                columns={2}
                onNight
              />
              <p
                data-reveal
                className="mt-10 flex gap-3 border-t border-night-line pt-6 text-[15px] leading-relaxed text-on-night-2"
              >
                <Info
                  weight="light"
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-brand-light"
                />
                {storm.assessment.note}
              </p>
              <div data-reveal className="mt-8">
                <EstimateLink
                  position="storm_assessment"
                  service={page.serviceId}
                  size="lg"
                  magnetic
                >
                  Request an Assessment
                </EstimateLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------- Documentation and insurance */}
      <section>
        <div
          className={cn(
            section,
            "grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20"
          )}
        >
          <SectionHeading
            eyebrow="Documentation"
            title={storm.documentation.heading}
            lead={storm.documentation.body}
            className="lg:sticky lg:top-36 lg:self-start"
          />
          <div>
            <p className="eyebrow text-[11px] text-ink-3" data-reveal>
              What Alderline provides
            </p>
            <NumberedPoints
              items={storm.documentation.items}
              columns={2}
              className="mt-6 gap-y-8 sm:grid-cols-1"
            />
            <aside
              data-reveal
              aria-label={storm.documentation.decisions.title}
              className="mt-12 flex gap-5 rounded-xs border border-line-strong bg-surface p-6 md:p-8"
            >
              <Scales
                weight="light"
                aria-hidden
                className="size-8 shrink-0 text-brand-ink"
              />
              <div>
                <h3 className="text-lg font-semibold">
                  {storm.documentation.decisions.title}
                </h3>
                <p className="mt-2 max-w-[60ch] text-[17px] leading-relaxed text-ink-2">
                  {storm.documentation.decisions.text} Alderline provides
                  construction services and documentation. We do not determine
                  coverage, negotiate claims or act as a public adjuster.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ----------------------------------------- What to do after a storm */}
      <section className="bg-surface">
        <div className={section}>
          <SectionHeading
            eyebrow="After a storm"
            title={storm.afterStorm.heading}
          />
          <NumberedPoints
            items={storm.afterStorm.steps}
            columns={2}
            className="mt-12 lg:grid-cols-4"
          />
        </div>
      </section>

      {/* ---------------------------------------- Repair or replacement */}
      <section>
        <div
          className={cn(
            section,
            "grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20"
          )}
        >
          <SectionHeading
            eyebrow="Honest recommendations"
            title={storm.repairOrReplace.heading}
          />
          <div data-reveal className="lg:pt-10">
            <p className="max-w-[58ch] text-lg leading-relaxed text-ink-2">
              {storm.repairOrReplace.body}
            </p>
            <Link
              href="/roofing/roof-repair"
              className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-brand-ink"
            >
              How we approach roof repairs
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Process */}
      {page.process?.length ? (
        <section className="on-night bg-night text-on-night">
          <div
            className={cn(
              section,
              "grid gap-16 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20"
            )}
          >
            <div className="lg:sticky lg:top-36 lg:self-start">
              <SectionHeading
                onNight
                eyebrow="Our process"
                title={page.processHeading?.title ?? "Our process."}
                lead={page.processHeading?.lead}
              />
            </div>
            <ProcessLine steps={page.process} onNight />
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------- The Alderline difference */}
      {page.difference?.length ? (
        <section
          className={cn(
            section,
            "grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20"
          )}
        >
          <SectionHeading
            eyebrow="The Alderline difference"
            title="A professional approach after the storm."
            className="lg:sticky lg:top-36 lg:self-start"
          />
          <NumberedPoints items={page.difference} columns={2} />
        </section>
      ) : null}

      <div className="border-t border-line bg-surface">
        <FaqList faqs={page.faqs} title={page.faqTitle} />
      </div>

      <ServiceLinks name="Storm restoration" links={relatedLinks} />

      <CtaBand
        position={`${page.serviceId}_final`}
        service={page.serviceId}
        title={page.cta?.title}
        text={page.cta?.text}
        image="evening"
      />

      <JsonLd
        data={serviceSchema({
          name: "Storm damage assessment and exterior restoration",
          description: page.seo.description,
          path: `/${page.path}`,
        })}
      />
    </>
  )
}

