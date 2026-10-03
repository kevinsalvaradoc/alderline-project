import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import { site } from "@/lib/content/site"
import { towns } from "@/lib/content/towns"
import { pageMetadata } from "@/lib/seo"
import { AreaMap } from "@/components/site/area-map"
import { CtaBand, PageHero } from "@/components/site/blocks"

export const metadata = pageMetadata({
  title: "Service Areas | Chicago NW Side & Suburbs | Alderline",
  description:
    "Alderline Exteriors serves Chicago's north and northwest side, Park Ridge, Des Plaines, Skokie and Norridge for roofing, siding, gutters and storm repairs.",
  path: "/service-areas",
})

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Service Areas", path: "/service-areas" }]}
        heading="Where we work"
        intro={site.serviceAreaText}
        position="service_areas"
        aside={<AreaMap />}
      />
      <section className="shell py-20 md:py-28">
        <ul data-reveal-stagger className="border-t border-line">
          {towns.map((t) => (
            <li key={t.slug} className="border-b border-line">
              <Link
                href={`/service-areas/${t.slug}`}
                className="group grid gap-3 py-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)_auto] md:items-center md:gap-10"
              >
                <span className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="size-2 shrink-0 rounded-full bg-line-strong transition-colors group-hover:bg-blue"
                  />
                  <span className="font-display text-2xl font-semibold group-hover:text-link">
                    {t.name}, IL
                  </span>
                </span>
                <span className="pl-6 leading-relaxed text-ink-2 md:pl-0">
                  {t.seo.description}
                </span>
                <ArrowRight
                  weight="bold"
                  aria-hidden
                  className="hidden size-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-link md:block"
                />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[60ch] text-ink-2">
          Near one of these towns but not listed? Call{" "}
          <a
            href={site.phone.href}
            className="font-medium text-ink tabular underline"
          >
            {site.phone.display}
          </a>{" "}
          and ask. More town pages are on the way.
        </p>
      </section>
      <CtaBand position="service_areas_final" />
    </>
  )
}
