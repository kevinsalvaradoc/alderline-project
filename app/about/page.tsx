import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, SealCheck } from "@phosphor-icons/react/dist/ssr"

import { about } from "@/lib/content/pages"
import { site } from "@/lib/content/site"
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
      <section className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            eyebrow={about.story.eyebrow}
            title={about.story.heading}
          />
          <Paragraphs
            items={about.story.body}
            className="mt-8 max-w-[60ch] text-lg leading-relaxed text-ink-2 [&>p:first-child]:font-display [&>p:first-child]:text-[1.4rem] [&>p:first-child]:leading-snug [&>p:first-child]:text-ink"
          />
        </div>
        <Photo
          image="roofReplacement"
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/5]"
          reveal
        />
      </section>

      {/* Team: names and roles as supplied; portraits appear once added */}
      {about.team.members.length ? (
        <section className="border-t border-line">
          <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
            <SectionHeading
              eyebrow={about.team.eyebrow}
              title={about.team.heading}
              lead={about.team.intro}
            />
            <ul data-reveal-stagger className="grid gap-10 sm:grid-cols-2 sm:gap-8">
              {about.team.members.map((m) => (
                <li key={m.name} className="border-t border-line-strong pt-6">
                  {m.photo ? (
                    <span className="relative mb-6 block aspect-[4/5] overflow-hidden rounded-xs bg-soft">
                      <Image
                        src={m.photo.src}
                        alt={m.photo.alt}
                        fill
                        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </span>
                  ) : null}
                  <p className="font-display text-[2rem] leading-tight">
                    {m.name}
                  </p>
                  <p className="eyebrow mt-3 text-[11px] text-brand-ink">
                    {m.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* One exterior, coordinated */}
      <section className="border-t border-line bg-surface">
        <div className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <Photo
            image="flatRoofing"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="order-last aspect-[4/3] lg:order-first"
            reveal
          />
          <div>
            <SectionHeading
              eyebrow={about.coordinated.eyebrow}
              title={about.coordinated.heading}
            />
            <Paragraphs
              items={about.coordinated.body}
              className="mt-7 max-w-[60ch] text-[17px] leading-relaxed text-ink-2"
            />
            <p data-reveal className="eyebrow mt-10 text-[11px] text-brand-ink">
              Residential &amp; commercial
            </p>
            <ul data-reveal-stagger className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {about.coordinated.capabilities.map((c) => (
                <li key={c.name}>
                  <Link
                    href={c.href}
                    className="group flex min-h-12 items-center justify-between gap-3 border-b border-line text-[16px] transition-colors hover:text-brand-ink"
                  >
                    {c.name}
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 shrink-0 text-brand-ink transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="shell py-20 md:py-28">
        <SectionHeading
          center
          eyebrow={about.values.eyebrow}
          title={about.values.heading}
        />
        <div className="mt-12">
          <StandardPillars
            items={about.values.items}
            icons={["handshake", "talk", "ruler", "broom"]}
          />
        </div>
      </section>

      {/* Mission */}
      <section className="on-night bg-night text-on-night">
        <figure className="shell py-20 md:py-28">
          <Eyebrow onNight>Our mission</Eyebrow>
          <blockquote
            data-scrub-text
            className="mt-8 max-w-[34ch] font-display text-[1.8rem] leading-[1.22] md:text-[2.6rem]"
          >
            &ldquo;{about.mission}&rdquo;
          </blockquote>
        </figure>
      </section>

      {/* Approach */}
      <section className="bg-surface">
        <div className="shell grid gap-16 py-20 md:py-28 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow={about.approach.eyebrow}
            title={about.approach.heading}
            className="lg:sticky lg:top-36 lg:self-start"
          />
          <ProcessLine steps={about.approach.steps} />
        </div>
      </section>

      {/* Credentials: only what is verified */}
      {credentials.length ? (
        <section className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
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
          <div className="shell py-20 md:py-28">
            <SectionHeading center eyebrow="What our clients say" title="Trusted by property owners across Chicago." />
            <Testimonials reviews={reviews} className="mt-14" />
          </div>
        </section>
      ) : null}

      {/* Where we work */}
      <section className="border-t border-line">
        <div className="shell flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:gap-12">
          <p data-reveal className="max-w-[70ch] text-[17px] leading-relaxed text-ink-2">
            {about.areas}
          </p>
          <Link
            data-reveal
            href="/service-areas"
            className="group inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-brand-ink"
          >
            Our service areas
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-500 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      <CtaBand position="about_final" text={about.cta.text} />
    </>
  )
}
