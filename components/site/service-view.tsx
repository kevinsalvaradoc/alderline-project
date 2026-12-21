import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check, ClipboardText, HouseLine, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { serviceMenu } from "@/lib/nav"
import { imageOf, images } from "@/lib/content/images"
import { offerService } from "@/lib/content/site"
import { projectsByService } from "@/lib/content/projects"
import { towns } from "@/lib/content/towns"
import type { ServicePage } from "@/lib/content/types"
import { serviceSchema } from "@/lib/schema"
import {
  CtaBand,
  Eyebrow,
  FaqList,
  PageHero,
  type Crumb,
} from "./blocks"
import { EstimateLink } from "./cta"
import { FeaturedProjects } from "./featured-projects"
import { JsonLd } from "./json-ld"
import { Paragraphs, Text } from "./rich-text"
import { ShowcaseHero } from "./showcase-hero"
import { TrustBar } from "./trust-bar"

/**
 * Shared service-page template (brief v2, Dec 2026): H1 and CTA → concise
 * scope and benefits → service/material options → genuine project evidence
 * (hidden when there is none) → FAQs → related services and towns → final
 * CTA. Pages whose sections carry an `anchor` use the brief v3 one-page
 * layout instead (ServiceShowcase). Content blocks outside these orders stay
 * in the CMS but are not rendered.
 */
export function ServiceView({ page }: { page: ServicePage }) {
  if (page.sections.some((x) => x.anchor)) return <ServiceShowcase page={page} />
  const crumbs: Crumb[] = [{ name: page.name, path: `/${page.path}` }]
  const [lead, ...more] = page.sections
  const evidence = projectsByService(page.serviceId).slice(0, 3)
  const options = page.options
    ? { heading: page.options.heading, intro: page.options.intro, items: page.options.items.map((o) => ({ title: o.title, text: o.text })) }
    : page.materials
      ? { heading: page.materials.heading, intro: page.materials.intro, items: page.materials.items }
      : null

  return (
    <>
      <PageHero
        crumbs={crumbs}
        heading={page.hero.heading}
        intro={page.hero.intro}
        image={page.hero.image}
        position={page.serviceId}
        service={offerService(page.serviceId)}
      />

      {/* Scope and benefits */}
      {lead ? (
        <section className="bg-surface">
          <div className="shell grid gap-10 py-16 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <h2 className="font-display text-[1.9rem] leading-[1.12] text-balance text-ink md:text-[2.4rem]">{lead.heading}</h2>
              <Paragraphs className="mt-5 max-w-[60ch] space-y-4 text-lg leading-relaxed text-ink-2" items={lead.body} />
              {more.map((m) => (
                <div key={m.heading} className="mt-8 border-t border-line pt-6">
                  <h3 className="text-xl font-bold text-ink">{m.heading}</h3>
                  <Paragraphs className="mt-2 max-w-[60ch] space-y-3 text-[16px] leading-relaxed text-ink-2" items={m.body.slice(0, 2)} />
                </div>
              ))}
            </div>
            {page.benefits?.length || page.stops.length ? (
              <ul className="grid content-start gap-4">
                {(page.benefits ?? page.stops.map((t) => ({ title: t, text: "" }))).map((b) => (
                  <li key={b.title} className="border-l-2 border-action bg-ground px-5 py-4">
                    <span className="block font-semibold text-ink">{b.title}</span>
                    {b.text ? <span className="mt-1 block text-[15px] leading-relaxed text-ink-3">{b.text}</span> : null}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Service and material options */}
      {options ? (
        <section className="bg-ground">
          <div className="shell py-16 md:py-20">
            <h2 className="font-display text-[1.9rem] leading-[1.12] text-ink md:text-[2.4rem]">{options.heading}</h2>
            {options.intro ? <p className="mt-3 max-w-[60ch] text-lg text-ink-2"><Text>{options.intro}</Text></p> : null}
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {options.items.map((o) => (
                <li key={o.title} className="rounded-xs border border-line bg-surface p-6">
                  <span className="block text-lg font-bold text-ink">{o.title}</span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-ink-3">{o.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Genuine project evidence only */}
      {evidence.length ? (
        <section className="bg-ground">
          <div className="shell py-16 md:py-20">
            <h2 className="font-display text-[1.9rem] leading-[1.12] text-ink md:text-[2.4rem]">Project evidence</h2>
            <FeaturedProjects projects={evidence} className="mt-8" />
          </div>
        </section>
      ) : null}

      {page.faqs.length ? <FaqList faqs={page.faqs} title={page.faqTitle} /> : null}

      <ServiceLinks
        name={page.name}
        links={[
          ...serviceMenu.filter((x) => x.id !== page.serviceId).map((x) => ({ name: x.name, href: x.href })),
        ]}
      />

      <CtaBand position={`${page.serviceId}_final`} title={page.cta?.title} text={page.cta?.text} service={offerService(page.serviceId)} />
      <JsonLd data={serviceSchema({ name: page.name, description: page.seo.description, path: `/${page.path}` })} />
    </>
  )
}

/**
 * Brief v3 one-page service layout (Roofing; the same pattern serves Siding,
 * Gutters and Interior Restoration once their sections carry anchors):
 * full-bleed hero → trust strip → in-page links → one section per anchored
 * content section (photo, copy, checklist, estimate button that pre-selects
 * the service and roof type) → genuine projects → FAQs → final CTA.
 */
const PROCESS_ICONS = [MagnifyingGlass, ClipboardText, HouseLine]

function ServiceShowcase({ page }: { page: ServicePage }) {
  const sections = page.sections.filter((x) => x.anchor)
  // Roofing offers stay off until the roofing license number is set (Site settings)
  const service = offerService(page.serviceId)
  const offersOff = service !== page.serviceId
  const evidence = projectsByService(page.serviceId).slice(0, 3)
  // An unknown photo slot falls back to the site hero rather than breaking the page
  const hero = imageOf(page.hero.image) ?? images.hero
  return (
    <>
      <ShowcaseHero
        crumbs={[{ name: page.name, path: `/${page.path}` }]}
        eyebrow={page.name}
        heading={page.hero.heading}
        intro={page.hero.intro}
        image={hero}
        position={page.serviceId}
        service={service}
      />

      <section aria-label="Why property owners choose Alderline" className="border-b border-line bg-surface">
        <TrustBar className="shell py-5 md:py-7" />
      </section>

      {/* In-page links */}
      <nav aria-label={`${page.name} services on this page`} className="border-b border-line bg-surface">
        {/* No divider rules: when the list wraps they would start a line */}
        <ul className="shell flex flex-wrap items-center justify-center gap-x-5 py-3 md:gap-x-8 md:py-4">
          {sections.map((x) => (
            <li key={x.anchor}>
              <a
                href={`#${x.anchor}`}
                className="inline-flex min-h-11 items-center px-1 text-[15px] font-semibold text-action underline-offset-4 hover:underline md:text-[17px]"
              >
                {x.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {sections.map((x, i) => {
        const img = x.image ? imageOf(x.image) : null
        const flip = i % 2 === 1
        return (
          <section
            key={x.anchor}
            id={x.anchor}
            aria-labelledby={`${x.anchor}-heading`}
            className={cn("border-b border-line", flip ? "bg-ground" : "bg-surface")}
          >
            <div className={cn("shell grid items-center gap-8 py-14 md:py-20", img && "lg:grid-cols-2 lg:gap-16")}>
              {img ? (
                <div className={cn("relative aspect-[16/10] overflow-hidden rounded-xs bg-soft", flip && "lg:order-2")}>
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
                </div>
              ) : null}
              <div>
                <h2
                  id={`${x.anchor}-heading`}
                  className="border-l-4 border-action pl-4 font-display text-[1.9rem] leading-[1.1] text-ink md:text-[2.5rem]"
                >
                  {x.heading}
                </h2>
                <Paragraphs className="mt-5 max-w-[58ch] space-y-3 text-[17px] leading-relaxed text-ink-2" items={x.body} />
                {x.points?.length ? (
                  <ul className="mt-6 grid gap-3">
                    {x.points.map((pt) => (
                      <li key={pt.title} className="flex gap-3">
                        <Check aria-hidden weight="bold" className="mt-1 size-5 shrink-0 text-action" />
                        <span>
                          <span className="font-semibold text-ink">{pt.title}</span>
                          {pt.text ? <span className="block text-[15px] leading-relaxed text-ink-3">{pt.text}</span> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <EstimateLink
                  position={`${page.serviceId}_${x.anchor}`}
                  service={service}
                  roofType={offersOff ? undefined : x.roofType}
                  className="mt-8"
                >
                  {offersOff ? "Ask About Roofing" : "Request a Free Estimate"}
                </EstimateLink>
              </div>
            </div>
          </section>
        )
      })}

      {/* Step-by-step process, shown only when the page has a process heading
          (Interior Restoration: "Our Restoration Process."). Older process steps
          left on other pages stay hidden, as before. */}
      {page.processHeading?.title && page.process?.length ? (
        <section aria-labelledby="service-process-heading" className="border-b border-line bg-surface">
          <div className="shell py-14 md:py-20">
            <h2 id="service-process-heading" className="border-l-4 border-action pl-4 font-display text-[1.9rem] leading-[1.1] text-ink md:text-[2.5rem]">
              {page.processHeading.title}
            </h2>
            {page.processHeading?.lead ? <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-ink-2">{page.processHeading.lead}</p> : null}
            <ol className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 lg:gap-6">
              {page.process.map((step, i) => {
                const Icon = PROCESS_ICONS[i % PROCESS_ICONS.length]
                return (
                  <li key={step.title} className="flex flex-col gap-4 rounded-xs border border-line bg-ground p-6 md:p-8">
                    <span className="flex items-center justify-between gap-4">
                      <span className="eyebrow text-brand-ink">{String(i + 1).padStart(2, "0")}</span>
                      <Icon aria-hidden weight="regular" className="size-8 text-action" />
                    </span>
                    <h3 className="font-display text-[1.5rem] leading-tight text-ink">{step.title}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-2">{step.text}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Genuine projects only; hidden when there are none */}
      {evidence.length ? (
        <section aria-labelledby="service-projects-heading" className="border-b border-line bg-surface">
          <div className="shell py-14 md:py-20">
            <Eyebrow>Our work</Eyebrow>
            <h2 id="service-projects-heading" className="mt-3 font-display text-[1.9rem] leading-[1.1] text-ink md:text-[2.5rem]">
              {`Recent ${page.name} Projects.`}
            </h2>
            <FeaturedProjects projects={evidence} className="mt-8" />
          </div>
        </section>
      ) : null}

      {page.faqs.length ? <FaqList faqs={page.faqs} title={page.faqTitle} /> : null}

      <CtaBand position={`${page.serviceId}_final`} title={page.cta?.title} text={page.cta?.text} service={service} />
      <JsonLd data={serviceSchema({ name: page.name, description: page.seo.description, path: `/${page.path}` })} />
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
