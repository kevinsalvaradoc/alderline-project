import type { Metadata } from "next"
import Image from "next/image"
import { notFound, redirect } from "next/navigation"
import { Check } from "@phosphor-icons/react/dist/ssr"

import { getLandingPage, landingPages } from "@/lib/content/landing"
import { servicePages } from "@/lib/content/services"
import { imageOf } from "@/lib/content/images"
import { roofingOffersLive, site } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import { Eyebrow, FaqList } from "@/components/site/blocks"
import { CallLink, EstimateLink } from "@/components/site/cta"
import { EstimateForm } from "@/components/site/estimate-form"

export const dynamicParams = false

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/estimate/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const lp = getLandingPage(slug)
  // Ad landing pages are never indexed: the organic service pages are
  return lp
    ? pageMetadata({ ...lp.seo, path: `/estimate/${lp.slug}`, noindex: true })
    : {}
}

/**
 * Ad landing page, brief v2: one shared template. Navy hero with the
 * estimate form beside it (service preset), the service photo with what the
 * work covers, a few FAQs from the service page and a closing band. No
 * navigation out except the logo, phone and privacy links.
 */
export default async function LandingPage({
  params,
}: PageProps<"/estimate/[slug]">) {
  const { slug } = await params
  const lp = getLandingPage(slug)
  const service = servicePages.find((s) => s.path === lp?.servicePath)
  if (!lp || !service) notFound()
  // Roofing ads stay off until the roofing license number is set (Site settings)
  if (service.serviceId === "roofing" && !roofingOffersLive()) redirect(`/${service.path}`)
  const position = `lp_${lp.slug}`
  const photo = imageOf(lp.hero.image)
  const scope = (service.benefits ?? service.materials?.items ?? []).slice(0, 4)

  return (
    <>
      <section className="on-night bg-night pt-[72px] text-on-night lg:pt-[84px]">
        <div className="shell grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-start lg:gap-16 lg:py-20">
          <div className="lg:pt-4">
            {lp.hero.eyebrow ? <Eyebrow onNight>{lp.hero.eyebrow}</Eyebrow> : null}
            <h1 className="mt-5 font-display text-[2.1rem] leading-[1.08] text-balance sm:text-[2.6rem] lg:text-[3.3rem]">
              {lp.hero.lines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-on-night-2">
              {lp.hero.intro}
            </p>
            {lp.hero.points.length ? (
              <ul className="mt-8 grid max-w-[52ch] gap-3">
                {lp.hero.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[16px] leading-snug">
                    <Check weight="bold" aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-light" />
                    {p}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <CallLink position={`${position}_hero`} tone="night" size="lg">
                Call {site.phone.display}
              </CallLink>
            </div>
          </div>

          <div
            id="estimate"
            className="rounded-xs bg-surface p-5 text-ink sm:p-8"
          >
            <h2 className="font-display text-[1.7rem] leading-tight">{lp.form.heading}</h2>
            {lp.form.text ? (
              <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{lp.form.text}</p>
            ) : null}
            <div className="mt-7">
              <EstimateForm position={`${position}_form`} preset={lp.formPreset} />
            </div>
          </div>
        </div>
      </section>

      {scope.length ? (
        <section aria-labelledby="scope-heading" className="bg-ground py-14 md:py-20">
          <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[16/11] overflow-hidden rounded-xs bg-soft">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
            </div>
            <div>
              <Eyebrow>{service.name}</Eyebrow>
              <h2 id="scope-heading" className="mt-3 font-display text-[1.9rem] leading-[1.12] text-balance text-ink md:text-[2.3rem]">
                {service.hero.heading}
              </h2>
              <ul className="mt-7 grid gap-5">
                {scope.map((p) => (
                  <li key={p.title} className="border-t border-line pt-4">
                    <span className="block font-semibold text-ink">{p.title}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-ink-2">{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <div className="border-t border-line bg-surface">
        <FaqList faqs={service.faqs.slice(0, lp.faqCount)} title={service.faqTitle} />
      </div>

      <section aria-labelledby="closing-heading" className="on-night bg-night text-on-night">
        <div className="shell flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <h2 id="closing-heading" className="font-display text-[2rem] leading-[1.1] md:text-[2.4rem]">
              {lp.closing.heading}
            </h2>
            {lp.closing.text ? (
              <p className="mt-3 text-lg text-on-night-2">{lp.closing.text}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <EstimateLink position={`${position}_final`} href="#estimate" tone="white" size="lg" icon={false}>
              Request a Free Estimate
            </EstimateLink>
            <CallLink position={`${position}_final`} tone="quiet" size="lg" className="text-on-night hover:text-on-night-2">
              {site.phone.display}
            </CallLink>
          </div>
        </div>
      </section>
    </>
  )
}
