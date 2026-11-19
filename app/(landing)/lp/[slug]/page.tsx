import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Check } from "@phosphor-icons/react/dist/ssr"

import { getLandingPage, landingPages } from "@/lib/content/landing"
import { servicePages } from "@/lib/content/services"
import { pageMetadata } from "@/lib/seo"
import {
  Eyebrow,
  FaqList,
  HeroBackdrop,
  HeroTitle,
  ProcessLine,
  SectionHeading,
} from "@/components/site/blocks"
import { CallLink, EstimateLink } from "@/components/site/cta"
import { EstimateForm } from "@/components/site/estimate-form"
import {
  Assurance,
  Deliverables,
  ProofBlock,
} from "@/components/site/sales-blocks"

export const dynamicParams = false

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/lp/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const lp = getLandingPage(slug)
  // Ad landing pages are never indexed: they duplicate the service page
  return lp
    ? pageMetadata({ ...lp.seo, path: `/lp/${lp.slug}`, noindex: true })
    : {}
}

export default async function LandingPage({
  params,
}: PageProps<"/lp/[slug]">) {
  const { slug } = await params
  const lp = getLandingPage(slug)
  const service = servicePages.find((s) => s.path === lp?.servicePath)
  if (!lp || !service) notFound()
  const position = `lp_${lp.slug}`

  return (
    <>
      {/* Hero with the form above the fold on desktop */}
      <section className="on-night relative isolate overflow-hidden bg-night text-on-night">
        <HeroBackdrop image={lp.hero.image} />
        <div className="shell grid gap-12 pt-32 pb-16 md:pt-40 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-start lg:gap-16 lg:pb-24">
          <div className="lg:pt-6">
            <div
              className="hero-fade"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <Eyebrow onNight>{lp.hero.eyebrow}</Eyebrow>
            </div>
            <HeroTitle
              lines={lp.hero.lines}
              className="mt-6 font-display text-[2.6rem] leading-[1.05] sm:text-[3.3rem] xl:text-[4.2rem]"
            />
            <p
              className="hero-fade mt-7 max-w-[54ch] text-lg leading-relaxed text-on-night-2"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              {lp.hero.intro}
            </p>
            <ul
              className="hero-fade mt-9 grid max-w-xl gap-x-8 gap-y-3 sm:grid-cols-2"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              {lp.hero.points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-3 text-[16px] text-on-night"
                >
                  <Check
                    weight="bold"
                    aria-hidden
                    className="size-4 shrink-0 text-brand-light"
                  />
                  {p}
                </li>
              ))}
            </ul>
            <div
              className="hero-fade mt-10 hidden lg:block"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              <CallLink position={`${position}_hero`} tone="night" size="lg" />
            </div>
          </div>

          <div
            id="estimate"
            className="hero-fade scroll-mt-28 rounded-xs bg-surface p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-9"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <h2 className="font-display text-[1.9rem] leading-tight">
              {lp.form.heading}
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-2">
              {lp.form.text}
            </p>
            <div className="mt-8">
              <EstimateForm
                position={`${position}_form`}
                preset={lp.formPreset}
              />
            </div>
          </div>
        </div>
      </section>

      {service.sales?.proof ? <ProofBlock proof={service.sales.proof} /> : null}
      {service.sales?.deliverables ? (
        <Deliverables deliverables={service.sales.deliverables} />
      ) : null}
      {service.sales ? (
        <Assurance
          protection={service.sales.protection}
          unexpected={service.sales.unexpected}
        />
      ) : null}

      {service.process?.length ? (
        <section className="shell grid gap-16 py-20 md:py-28 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow="How it works"
            title={service.processHeading?.title ?? "Every step, before it happens."}
            className="lg:sticky lg:top-36 lg:self-start"
          />
          <ProcessLine steps={service.process} />
        </section>
      ) : null}

      <div className="border-t border-line bg-surface">
        <FaqList
          faqs={service.faqs.slice(0, lp.faqCount)}
          title={service.faqTitle}
        />
      </div>

      <section className="on-night bg-night text-on-night">
        <div className="shell flex flex-col gap-10 py-20 md:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-[2.3rem] leading-[1.08] text-balance md:text-[3.1rem]">
              {lp.closing.heading}
            </h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-on-night-2">
              {lp.closing.text}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <EstimateLink
              position={`${position}_final`}
              href="#estimate"
              size="lg"
            />
            <CallLink position={`${position}_final`} tone="night" size="lg" />
          </div>
        </div>
      </section>
    </>
  )
}
