import Link from "next/link"
import { ArrowUpRight, SealCheck } from "@phosphor-icons/react/dist/ssr"

import { about } from "@/lib/content/pages"
import { coreServices, projectProcess, site } from "@/lib/content/site"
import { publishedReviews } from "@/lib/content/reviews"
import { pageMetadata } from "@/lib/seo"
import {
  CtaBand,
  Eyebrow,
  PageHero,
  Photo,
  ProcessLine,
  SectionHeading,
} from "@/components/site/blocks"
import { Paragraphs, Text } from "@/components/site/rich-text"
import { StandardPillars } from "@/components/site/standard-pillars"
import { Testimonials } from "@/components/site/testimonials"

export const metadata = pageMetadata({ ...about.seo, path: "/about" })

/** Only verified, supplied credentials. Nothing renders until one exists. */
function credentialLines() {
  const c = site.credentials
  return [
    site.licenseNumber
      ? { title: "Illinois roofing license", text: `License #${site.licenseNumber}` }
      : null,
    c.insured && c.insuranceText
      ? { title: "Insurance", text: c.insuranceText }
      : null,
    ...c.certifications.map((t) => ({ title: "Certification", text: t })),
    ...c.manufacturers.map((t) => ({ title: "Manufacturer", text: t })),
    site.warrantyText ? { title: "Warranty", text: site.warrantyText } : null,
  ].filter(Boolean) as { title: string; text: string }[]
}

export default function AboutPage() {
  const credentials = credentialLines()
  const reviews = publishedReviews()
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About Alderline"
        heading={about.heading}
        intro={about.intro}
        image="about"
        position="about"
      />

      {/* Story */}
      <section className="shell grid gap-14 py-24 md:py-32 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <div>
          <SectionHeading eyebrow="Our story" title="One team for the whole exterior." />
          <Paragraphs
            items={about.story}
            className="mt-8 max-w-[60ch] text-lg leading-relaxed text-ink-2 [&>p:first-child]:font-display [&>p:first-child]:text-[1.45rem] [&>p:first-child]:leading-snug [&>p:first-child]:text-ink"
          />
          <ul data-reveal-stagger className="mt-10 border-t border-line">
            {coreServices.map((s) => (
              <li key={s.id}>
                <Link
                  href={s.href}
                  className="group flex min-h-14 items-center justify-between border-b border-line text-[17px] transition-colors hover:text-brand-ink"
                >
                  {s.name}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 text-brand-ink transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Photo
          image="roofReplacement"
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/5]"
          reveal
        />
      </section>

      {/* Mission */}
      <section className="on-night bg-night text-on-night">
        <figure className="shell py-24 md:py-36">
          <div data-reveal>
            <Eyebrow onNight>Why Alderline exists</Eyebrow>
          </div>
          <blockquote
            data-scrub-text
            className="mt-8 max-w-[28ch] font-display text-[2rem] leading-[1.18] md:text-[3.2rem]"
          >
            &ldquo;{site.mission}&rdquo;
          </blockquote>
        </figure>
      </section>

      {/* The Alderline Standard */}
      <section className="shell py-24 md:py-32">
        <SectionHeading
          center
          eyebrow={about.standard.eyebrow}
          title={about.standard.heading}
          lead={about.standard.lead}
        />
        <div className="mt-16">
          <StandardPillars />
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line bg-surface">
        <div className="shell grid gap-16 py-24 md:py-32 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow="Our process"
            title="From consultation to final walkthrough."
            lead="Inspection, photos and a written estimate first. Property protected, sites cleaned daily, and a walkthrough together at the end."
            className="lg:sticky lg:top-36 lg:self-start"
          />
          <ProcessLine steps={projectProcess} />
        </div>
      </section>

      {/* Credentials: only what is verified */}
      {credentials.length ? (
        <section className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow={about.credentials.eyebrow}
            title={about.credentials.heading}
          />
          <ul data-reveal-stagger className="grid gap-px sm:grid-cols-2">
            {credentials.map((c) => (
              <li key={c.title + c.text} className="flex gap-4 border-t border-line-strong py-6">
                <SealCheck weight="light" aria-hidden className="size-7 shrink-0 text-brand-ink" />
                <div>
                  <p className="eyebrow text-[11px] text-ink-3">{c.title}</p>
                  <p className="mt-2 text-[17px]">
                    <Text>{c.text}</Text>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {reviews.length ? (
        <section className="border-t border-line">
          <div className="shell py-24 md:py-32">
            <SectionHeading center eyebrow="What our clients say" title="Trusted by homeowners across Chicago." />
            <Testimonials reviews={reviews} className="mt-14" />
          </div>
        </section>
      ) : null}

      <CtaBand position="about_final" />
    </>
  )
}
