import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CaretRight,
  ChatsCircle,
  ClipboardText,
  FileText,
  GoogleLogo,
  HardHat,
  HouseLine,
  Plus,
  SealCheck,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr"

import { home } from "@/lib/content/home"
import { projectProcess, site } from "@/lib/content/site"
import { images } from "@/lib/content/images"
import type { ImageKey } from "@/lib/content/types"
import { towns } from "@/lib/content/towns"
import { featuredProjects, projects } from "@/lib/content/projects"
import { publishedReviews } from "@/lib/content/reviews"
import { faqSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { Eyebrow } from "@/components/site/blocks"
import { CallLink, EstimateLink } from "@/components/site/cta"
import { actionStyles } from "@/components/site/button-styles"
import { FeaturedProjects } from "@/components/site/featured-projects"
import { JsonLd } from "@/components/site/json-ld"
import { ShowcaseHero } from "@/components/site/showcase-hero"
import { Testimonials } from "@/components/site/testimonials"
import { TrustBar } from "@/components/site/trust-bar"

export const metadata = pageMetadata({ ...home.seo, path: "/" })

const photo = (key: string | null | undefined) => (key ? images[key as ImageKey] : undefined)
// Kevin's sketch (20 Dec 2026): clipboard check, document, hard hat, shield check
const DIFFERENCE_ICONS = [SealCheck, FileText, HardHat, ShieldCheck]
const STEP_ICONS = [CalendarCheck, ClipboardText, HouseLine]

/**
 * Homepage (Kevin, 20 Dec 2026): hero → trust bar → services with the
 * Interior Restoration band → customer reviews (moved above services once a
 * genuine review is published; Kevin, 22 Dec) → recent work (genuine only)
 * → the Alderline difference → how it works → service areas → FAQs → final
 * navy band.
 */
export default function HomePage() {
  const fp = featuredProjects()
  const featured = (fp.length ? fp : projects).slice(0, 3)
  const reviews = publishedReviews()
  const [headline, tagline] = home.hero.lines
  const hero = photo(home.hero.image) ?? images.hero
  const interiorPhoto = photo(home.interior.image)
  const faqs = home.faqs.slice(0, 5)
  // Reviews: hidden until there is a published review or a review link. No ratings or counts are invented.
  const showReviews = reviews.length > 0 || Boolean(site.googleReviewUrl || site.googleWriteReviewUrl)
  const reviewsFirst = reviews.length > 0
  const reviewsSection = (
    <section aria-labelledby="reviews-heading" className={`py-14 md:py-24 ${reviewsFirst ? "bg-ground" : "border-t border-line bg-surface"}`}>
      <div className="shell">
        <div className="mx-auto max-w-[44rem] text-center">
          <Eyebrow className="justify-center">{home.reviews.eyebrow}</Eyebrow>
          <h2 id="reviews-heading" className="mt-3 font-display text-[2rem] leading-[1.08] text-ink md:text-[2.75rem]">
            {home.reviews.heading}
          </h2>
          {home.reviews.lead ? <p className="mt-4 text-lg leading-relaxed text-balance text-ink-2">{home.reviews.lead}</p> : null}
        </div>
        <Testimonials reviews={reviews} className="mt-10" links={false} />
        {site.googleReviewUrl || site.googleWriteReviewUrl ? (
          <div className={`mx-auto flex max-w-[44rem] flex-col items-center gap-5 ${reviews.length > 0 ? "mt-10 border-t border-line pt-8" : "mt-8"}`}>
            <p className="inline-flex items-center gap-2 text-lg font-semibold text-ink">
              <GoogleLogo aria-hidden weight="bold" className="size-5 text-action" />
              Google Reviews
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {site.googleReviewUrl ? (
                <a href={site.googleReviewUrl} target="_blank" rel="noopener" className={actionStyles({ tone: "action", size: "lg" })}>
                  Read Google Reviews
                  <ArrowUpRight aria-hidden className="size-5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
              {site.googleWriteReviewUrl ? (
                <a href={site.googleWriteReviewUrl} target="_blank" rel="noopener" className={actionStyles({ tone: "outline", size: "lg" })}>
                  Leave a Review
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )

  return (
    <>
      <ShowcaseHero eyebrow={home.hero.eyebrow} heading={headline} tagline={tagline} intro={home.hero.intro} image={hero} position="home_hero" />

      {/* Trust strip */}
      <section aria-label="Why property owners choose Alderline" className="border-b border-line bg-surface">
        <TrustBar className="shell py-5 md:py-7" />
      </section>

      {reviewsFirst && reviewsSection}

      {/* Services */}
      <section aria-labelledby="services-heading" className={`bg-ground py-14 md:py-24 ${reviewsFirst ? "border-t border-line" : ""}`}>
        <div className="shell">
          <Eyebrow>{home.services.eyebrow}</Eyebrow>
          <h2 id="services-heading" className="mt-3 font-display text-[2rem] leading-[1.08] text-ink md:text-[2.75rem]">
            {home.services.heading}
          </h2>
          {home.services.lead && <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-ink-2">{home.services.lead}</p>}
          <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
            {home.services.cards.map((c) => {
              const img = photo(c.image)
              return (
                <li key={c.href}>
                  <Link href={c.href} className="group flex h-full flex-col overflow-hidden rounded-xs border border-line bg-surface transition-colors duration-300 hover:border-action/50">
                    <span className="relative block aspect-[16/7] overflow-hidden bg-soft md:aspect-[16/10]">
                      {img && <Image src={img.src} alt="" fill sizes="(min-width: 768px) 31vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />}
                    </span>
                    <span className="flex flex-1 flex-col p-5 md:p-7">
                      <span className="font-display text-[1.75rem] leading-tight text-ink">{c.title}</span>
                      <span className="mt-2 block text-[16px] leading-relaxed text-ink-2">{c.text}</span>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-semibold text-action">
                        Learn more<span className="sr-only"> about {c.title.toLowerCase()}</span>
                        <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Interior Restoration: supporting service, a wide band under the cards */}
          {home.interior.heading && home.interior.href && (
            <Link href={home.interior.href} className="group mt-4 grid overflow-hidden rounded-xs bg-night text-on-night md:mt-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              {interiorPhoto && (
                <span className="relative block aspect-[16/7] overflow-hidden md:aspect-auto md:min-h-[220px]">
                  <Image src={interiorPhoto.src} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                </span>
              )}
              <span className="on-night flex flex-col justify-center border-l-4 border-action p-6 md:p-10">
                <span className="font-display text-[1.75rem] leading-tight md:text-[2.1rem]">{home.interior.heading}</span>
                <span className="mt-2 block max-w-[48ch] text-[16px] leading-relaxed text-on-night-2 md:text-[17px]">{home.interior.text}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-on-night group-hover:text-brand-light">
                  Learn more<span className="sr-only"> about interior restoration</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* Customer reviews (brief, 17 Dec; Kevin, 22 Dec): genuine reviews only, plus the Google review links.
          Once a genuine review is published the section moves up, straight after the trust strip. */}
      {showReviews && !reviewsFirst && reviewsSection}

      {/* Recent work: genuine Alderline projects only; hidden when there are none */}
      {featured.length > 0 && (
        <section aria-labelledby="projects-heading" className="border-t border-line bg-ground py-14 md:py-24">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>{home.projects.eyebrow}</Eyebrow>
                <h2 id="projects-heading" className="mt-3 font-display text-[2rem] leading-[1.08] text-ink md:text-[2.75rem]">
                  {home.projects.heading}
                </h2>
                {home.projects.lead && <p className="mt-3 text-lg text-ink-2">{home.projects.lead}</p>}
              </div>
              <Link href="/projects" className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-action">
                View All Projects
                <CaretRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <FeaturedProjects projects={featured} className="mt-10" />
          </div>
        </section>
      )}

      {/* The Alderline difference */}
      <section aria-labelledby="why-heading" className="border-t border-line bg-surface py-14 md:py-24">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <div>
            <Eyebrow>{home.standard.eyebrow}</Eyebrow>
            <h2 id="why-heading" className="mt-3 font-display text-[2rem] leading-[1.08] text-ink md:text-[2.75rem]">
              {home.standard.heading}
            </h2>
            </div>
            <p className="max-w-[54ch] text-lg leading-relaxed text-ink-2">{home.standard.lead}</p>
          </div>
          {home.standard.points.length > 0 && (
            <ul className="mt-10 grid gap-px overflow-hidden rounded-xs border border-line bg-line sm:grid-cols-2 md:mt-12">
              {home.standard.points.map((p, i) => {
                const Icon = DIFFERENCE_ICONS[i % DIFFERENCE_ICONS.length]
                return (
                  <li key={p.title} className="flex flex-col gap-3 bg-ground p-6 md:p-8">
                    <Icon aria-hidden weight="regular" className="size-8 text-action" />
                    <h3 className="font-display text-[1.5rem] leading-tight text-ink">{p.title}</h3>
                    <p className="text-[15px] leading-relaxed text-pretty text-ink-2">{p.text}</p>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>

      {/* How it works (Kevin, 20 Dec 2026) */}
      {projectProcess.length > 0 && (
        <section aria-labelledby="process-heading" className="border-t border-line bg-ground py-14 md:py-24">
          <div className="shell">
            <div className="mx-auto max-w-[44rem] text-center">
              <Eyebrow className="justify-center">{home.process.eyebrow}</Eyebrow>
              <h2 id="process-heading" className="mt-3 font-display text-[2rem] leading-[1.08] text-ink md:text-[2.75rem]">
                {home.process.heading}
              </h2>
              {home.process.lead ? <p className="mt-4 text-lg leading-relaxed text-balance text-ink-2">{home.process.lead}</p> : null}
            </div>
            <ol className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 lg:gap-6">
              {projectProcess.map((step, i) => {
                const Icon = STEP_ICONS[i % STEP_ICONS.length]
                return (
                  <li key={step.title} className="flex flex-col gap-4 rounded-xs border border-line bg-surface p-6 md:p-8">
                    <span className="flex items-center justify-between gap-4">
                      <span className="eyebrow text-brand-ink">{`Step ${String(i + 1).padStart(2, "0")}`}</span>
                      <Icon aria-hidden weight="regular" className="size-8 text-action" />
                    </span>
                    <h3 className="font-display text-[1.5rem] leading-tight text-ink">{step.title}</h3>
                    <p className="text-[15px] leading-relaxed text-pretty text-ink-2">{step.text}</p>
                  </li>
                )
              })}
            </ol>
            <div className="mt-10 flex justify-center">
              <EstimateLink position="home_process" size="lg">
                Request a Free Estimate
              </EstimateLink>
            </div>
          </div>
        </section>
      )}

      {/* Service areas */}
      <section aria-labelledby="areas-heading" className="border-t border-line bg-surface py-14 md:py-24">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <Eyebrow>{home.areas.eyebrow}</Eyebrow>
            <h2 id="areas-heading" className="mt-3 font-display text-[1.9rem] leading-[1.1] text-ink md:text-[2.4rem]">
              {home.areas.heading}
            </h2>
            {home.areas.lead && <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-ink-2">{home.areas.lead}</p>}
            {home.areas.languages && (
              <p className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-ink">
                <ChatsCircle aria-hidden className="size-5 text-action" />
                {home.areas.languages}
              </p>
            )}
          </div>
          <div>
            <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {towns.map((t) => (
                <li key={t.slug}>
                  <Link href={`/service-areas/${t.slug}`} className="flex min-h-11 items-center justify-center rounded-xs border border-line bg-ground px-4 text-[15px] font-medium text-ink transition-colors hover:border-action hover:text-action">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/service-areas" className="group mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold text-action">
              View Service Areas
              <CaretRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently asked questions, using the standard answers */}
      {faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="border-t border-line bg-ground py-14 md:py-24">
          <div className="shell grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 id="faq-heading" className="mt-3 font-display text-[1.9rem] leading-[1.1] text-ink md:text-[2.4rem]">
                Frequently Asked Questions.
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.question} className="group">
                  <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold text-pretty text-ink marker:content-none focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus aria-hidden className="size-4 shrink-0 text-action transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" />
                  </summary>
                  <p className="max-w-[60ch] pr-10 pb-6 leading-relaxed text-pretty text-ink-2">{f.answer}</p>
                </details>
              ))}
            </div>
            <JsonLd data={faqSchema(faqs)} />
          </div>
        </section>
      )}

      {/* Final call to action */}
      <section aria-labelledby="final-heading" className="on-night bg-night text-on-night">
        <div className="shell flex flex-col gap-8 py-14 md:py-20 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="final-heading" className="font-display text-[2rem] leading-[1.08] md:text-[2.75rem]">
              {home.cta.heading ?? "Planning an exterior project?"}
            </h2>
            <p className="mt-3 text-lg text-on-night-2">{home.cta.text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <EstimateLink position="home_final" tone="white" size="lg">
              Request a Free Estimate
            </EstimateLink>
            <CallLink position="home_final" tone="night" size="lg" />
          </div>
        </div>
      </section>
    </>
  )
}
