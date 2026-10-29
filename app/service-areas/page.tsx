import Link from "next/link"
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr"

import { site } from "@/lib/content/site"
import { towns } from "@/lib/content/towns"
import { pageMetadata } from "@/lib/seo"
import { AreaMap } from "@/components/site/area-map"
import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks"

export const metadata = pageMetadata({
  title: "Service Areas | Chicago & North Suburbs | Alderline Exteriors",
  description:
    "Roofing, siding, gutters and storm repairs across Chicago's north and northwest side, Park Ridge, Des Plaines, Skokie and Norridge. Local notes on homes, weather and permits.",
  path: "/service-areas",
})

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Service Areas", path: "/service-areas" }]}
        eyebrow="Where we work"
        heading="Chicago and the suburbs next door."
        intro={site.serviceAreaText}
        image="estate"
        position="service_areas"
        aside={<AreaMap />}
      />
      <section className="shell py-24 md:py-32">
        <SectionHeading
          eyebrow="Town by town"
          title="Local notes on homes, weather and permits."
          lead="Every town page covers the housing stock we see there, the weather it takes, and the permit rules that apply, so you know what to expect before we arrive."
        />
        <ul data-reveal-stagger className="mt-14 border-t border-line-strong">
          {towns.map((t) => (
            <li key={t.slug} className="border-b border-line-strong">
              <Link
                href={`/service-areas/${t.slug}`}
                className="group grid gap-3 py-9 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)_auto] md:items-center md:gap-12"
              >
                <span className="font-display text-[2rem] leading-tight transition-colors group-hover:text-brand-ink">
                  {t.name}, IL
                </span>
                <span className="leading-relaxed text-ink-2">
                  {t.seo.description}
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="hidden size-6 text-brand-ink transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:block"
                />
              </Link>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-10 max-w-[60ch] text-lg text-ink-2">
          Near one of these towns but not listed? Call{" "}
          <a
            href={site.phone.href}
            className="font-medium text-ink tabular underline decoration-brand underline-offset-4"
          >
            {site.phone.display}
          </a>{" "}
          and ask.
        </p>
      </section>
      <CtaBand position="service_areas_final" />
    </>
  )
}
