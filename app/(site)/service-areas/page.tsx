import Link from "next/link"
import { ArrowUpRight, Scales } from "@phosphor-icons/react/dist/ssr"

import { serviceAreas, coverage } from "@/lib/content/service-areas"
import { towns } from "@/lib/content/towns"
import { pageMetadata } from "@/lib/seo"
import { AreaMap } from "@/components/site/area-map"
import {
  CtaBand,
  FaqList,
  NumberedPoints,
  PageHero,
  SectionHeading,
} from "@/components/site/blocks"
import { Text } from "@/components/site/rich-text"

export const metadata = pageMetadata({
  ...serviceAreas.seo,
  path: "/service-areas",
})

export default function ServiceAreasPage() {
  const sa = serviceAreas
  return (
    <>
      <PageHero
        crumbs={[{ name: "Service Areas", path: "/service-areas" }]}
        eyebrow={sa.hero.eyebrow}
        heading={sa.hero.heading}
        intro={sa.hero.intro}
        image="estate"
        position="service_areas"
        aside={<AreaMap />}
      />

      {/* ------------------------------------------- Cities and communities */}
      <section className="shell py-20 md:py-28">
        <SectionHeading
          eyebrow={sa.cities.eyebrow}
          title={sa.cities.heading}
          lead={sa.cities.lead}
        />
        <ul
          data-reveal-stagger
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {towns.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/service-areas/${t.slug}`}
                data-spotlight
                className="spotlight group flex h-full flex-col rounded-xs border border-line bg-surface p-6 transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-40px_rgba(8,19,42,0.5)]"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-[1.6rem] leading-tight transition-colors group-hover:text-brand-ink">
                    {t.name}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-5 shrink-0 text-brand-ink transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="eyebrow mt-1 text-[10px] text-ink-3">
                  Illinois
                </span>
                <span className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-2">
                  {t.housing.heading}
                </span>
                {t.neighborhoods?.length ? (
                  <span className="mt-4 text-[13px] leading-relaxed text-ink-3">
                    Including {t.neighborhoods.slice(0, 6).join(", ")}
                  </span>
                ) : null}
                <span className="mt-6 text-sm font-medium text-brand-ink underline decoration-current/30 underline-offset-4">
                  Local notes for {t.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-8 max-w-[64ch] text-[16px] text-ink-2">
          <Text>{sa.cities.note}</Text>
        </p>
      </section>

      {/* --------------------------------------------- Services + coverage */}
      <section className="on-night bg-night text-on-night">
        <div className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
          <div>
            <SectionHeading
              onNight
              eyebrow={sa.services.eyebrow}
              title={sa.services.heading}
            />
            <div
              data-reveal
              className="mt-10 grid gap-8 border-t border-night-line pt-8 sm:grid-cols-2"
            >
              {(
                [
                  ["Residential", coverage.residential],
                  ["Commercial", coverage.commercial],
                ] as const
              ).map(([label, items]) => (
                <div key={label}>
                  <p className="eyebrow text-[11px] text-brand-light">{label}</p>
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
          </div>
          <ul
            data-reveal-stagger
            className="border-t border-night-line"
          >
            {sa.services.items.map((s) => (
              <li key={s.href} className="border-b border-night-line">
                <Link
                  href={s.href}
                  className="group grid gap-2 py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)_auto] md:items-center md:gap-8"
                >
                  <span className="font-display text-[1.6rem] leading-tight transition-colors group-hover:text-brand-light">
                    {s.name}
                  </span>
                  <span className="text-[16px] leading-relaxed text-on-night-2">
                    {s.text}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="hidden size-5 text-brand-light transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------- Climate and permits */}
      <section className="bg-surface">
        <div className="shell py-20 md:py-28">
          <SectionHeading
            eyebrow={sa.climate.eyebrow}
            title={sa.climate.heading}
            lead={sa.climate.lead}
          />
          <NumberedPoints items={sa.climate.items} className="mt-12" />
          <aside
            data-reveal
            aria-label={sa.permits.heading}
            className="mt-14 flex gap-5 rounded-xs border border-line-strong bg-ground p-6 md:p-8"
          >
            <Scales
              weight="light"
              aria-hidden
              className="size-8 shrink-0 text-brand-ink"
            />
            <div>
              <h3 className="text-lg font-semibold">{sa.permits.heading}</h3>
              <p className="mt-2 max-w-[70ch] text-[17px] leading-relaxed text-ink-2">
                <Text>{sa.permits.text}</Text>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <div className="border-t border-line">
        <FaqList faqs={sa.faqs} title="Common Service Area Questions" />
      </div>

      <CtaBand
        position="service_areas_final"
        title={sa.cta.title}
        text={sa.cta.text}
      />
    </>
  )
}
