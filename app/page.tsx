import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowDown } from "@phosphor-icons/react/dist/ssr"

import { home } from "@/lib/content/home"
import { projectProcess } from "@/lib/content/site"
import { images } from "@/lib/content/images"
import { towns } from "@/lib/content/towns"
import { articles } from "@/lib/content/articles"
import { beforeAfterPairs, featuredProjects } from "@/lib/content/projects"
import { publishedReviews } from "@/lib/content/reviews"
import { pageMetadata } from "@/lib/seo"
import { AreaMap } from "@/components/site/area-map"
import { ArticleCards } from "@/components/site/article-cards"
import { BeforeAfterSlider } from "@/components/site/before-after"
import {
  CtaBand,
  Eyebrow,
  HeroTitle,
  Photo,
  ProcessLine,
  SectionHeading,
} from "@/components/site/blocks"
import { EstimateLink } from "@/components/site/cta"
import { FeaturedProjects } from "@/components/site/featured-projects"
import { Marquee } from "@/components/site/marquee"
import { ServiceCards } from "@/components/site/service-cards"
import { StandardPillars } from "@/components/site/standard-pillars"
import { Testimonials } from "@/components/site/testimonials"
import { TrustBar } from "@/components/site/trust-bar"

export const metadata = pageMetadata({ ...home.seo, path: "/" })

export default function HomePage() {
  const featured = featuredProjects()
  const pair = beforeAfterPairs()[0]
  const reviews = publishedReviews()

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="on-night relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-on-night">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div
            data-parallax="10"
            className="hero-media absolute -inset-x-[3%] -inset-y-[10%]"
          >
            <div data-pointer className="absolute inset-0">
              <Image
                src={images.hero.src}
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                sizes="100vw"
                quality={50}
                className="object-cover object-[60%_center]"
              />
            </div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(8,19,42,0.92)_0%,rgba(8,19,42,0.7)_45%,rgba(8,19,42,0.2)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night via-night/60 to-transparent" />
          <div data-dim className="absolute inset-0 bg-night opacity-0" />
        </div>

        <div className="shell flex flex-1 flex-col justify-end pt-36 pb-10 md:pb-12">
          <div className="max-w-5xl">
            <div
              className="hero-fade"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <Eyebrow onNight>{home.hero.eyebrow}</Eyebrow>
            </div>
            <HeroTitle
              lines={home.hero.lines}
              className="mt-6 font-display text-[2.6rem] leading-[1.06] sm:text-[3.4rem] md:text-[4.2rem] xl:text-[4.9rem] [&>span]:md:whitespace-nowrap"
            />
            <p
              className="hero-fade mt-8 max-w-[56ch] text-lg leading-relaxed text-on-night-2 md:text-xl md:leading-relaxed"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              {home.hero.intro}
            </p>
            <div
              className="hero-fade mt-10 flex flex-col gap-3 sm:flex-row"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              <EstimateLink position="home_hero" size="lg" magnetic />
              <a
                href="#services"
                className="group/btn inline-flex h-14 items-center justify-center gap-2.5 rounded-xs border border-on-night/40 px-7 text-[15px] font-medium text-on-night transition-colors duration-300 hover:border-on-night hover:bg-on-night hover:text-night"
              >
                Explore our services
                <ArrowDown
                  aria-hidden
                  className="size-[17px] transition-transform duration-500 group-hover/btn:translate-y-0.5"
                />
              </a>
            </div>
          </div>
          <TrustBar className="mt-16 md:mt-24" />
          <div
            aria-hidden
            className="hero-fade absolute right-10 bottom-36 hidden flex-col items-center gap-4 lg:flex"
            style={{ "--i": 6 } as React.CSSProperties}
          >
            <span className="eyebrow text-[10px] text-on-night-2 [writing-mode:vertical-rl]">
              Scroll
            </span>
            <span className="scroll-cue relative block h-16 w-px overflow-hidden bg-on-night/15" />
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Services */}
      <section id="services" className="scroll-mt-20">
        <div className="shell py-24 md:py-32">
          <SectionHeading
            center
            eyebrow={home.services.eyebrow}
            title={home.services.heading}
            lead={home.services.lead}
          />
          <div className="mt-16">
            <ServiceCards />
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- Craft in the details */}
      <section className="on-night overflow-hidden bg-night text-on-night">
        <div className="shell grid gap-14 py-24 md:py-32 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
          <div className="relative">
            <div
              data-image-reveal
              className="relative aspect-[4/5] overflow-hidden rounded-xs bg-night-2 md:aspect-[5/4] lg:aspect-[4/5]"
            >
              <div
                data-parallax="8"
                className="absolute inset-x-0 -inset-y-[10%]"
              >
                <Image
                  src={images.roofRepair.src}
                  alt={images.roofRepair.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div
              data-reveal
              className="absolute -right-3 -bottom-8 hidden w-[46%] overflow-hidden rounded-xs border-4 border-night md:block lg:-right-10"
            >
              <Photo
                image="gutterDetail"
                sizes="22vw"
                className="aspect-[4/3] rounded-none"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              onNight
              eyebrow={home.craft.eyebrow}
              title={home.craft.heading}
            />
            <p
              data-reveal
              className="mt-6 max-w-[56ch] text-lg leading-relaxed text-on-night-2"
            >
              {home.craft.text}
            </p>
            <ul
              data-reveal-stagger
              className="mt-10 grid gap-px sm:grid-cols-2"
            >
              {home.craft.points.map((p, i) => (
                <li
                  key={p.title}
                  className="flex gap-4 border-t border-night-line py-5 pr-4"
                >
                  <span className="font-display text-brand-light tabular">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[16px] font-semibold">
                      {p.title}
                    </span>
                    <span className="mt-1.5 block text-[15px] leading-relaxed text-on-night-2">
                      {p.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <Link
              data-reveal
              href="#services"
              className="group mt-10 inline-flex items-center gap-2 text-[15px] font-medium text-brand-light"
            >
              Our roofing, siding and gutter services
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- Featured work */}
      {featured.length > 0 ? (
        <section className="on-night border-t border-night-line bg-night text-on-night">
          <div className="shell py-24 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <SectionHeading
                onNight
                eyebrow={home.projects.eyebrow}
                title={home.projects.heading}
                lead={home.projects.lead}
              />
              <Link
                data-reveal
                href="/projects"
                className="inline-flex h-12 items-center gap-2 rounded-xs border border-on-night/40 px-6 text-[15px] font-medium transition-colors hover:bg-on-night hover:text-night"
              >
                View all projects
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <FeaturedProjects projects={featured} className="mt-14" />
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------- The Alderline Standard */}
      <section className="bg-surface">
        <div className="shell py-24 md:py-32">
          <SectionHeading
            center
            eyebrow={home.standard.eyebrow}
            title={home.standard.heading}
            lead={home.standard.lead}
          />
          <div className="mt-16">
            <StandardPillars />
          </div>
          <figure className="mx-auto mt-20 max-w-3xl text-center">
            <blockquote
              data-scrub-text
              className="font-display text-[1.6rem] leading-[1.3] text-balance md:text-[2.2rem]"
            >
              &ldquo;{home.standard.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 eyebrow text-ink-3">
              The Alderline mission
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ----------------------------------------------------------- Process */}
      <section>
        <div className="shell grid gap-16 py-24 md:py-32 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <SectionHeading
              eyebrow={home.process.eyebrow}
              title={home.process.heading}
              lead={home.process.lead}
            />
            <div data-reveal className="mt-10">
              <EstimateLink position="home_process" size="lg" magnetic>
                Start with an inspection
              </EstimateLink>
            </div>
          </div>
          <ProcessLine steps={projectProcess} />
        </div>
      </section>

      {/* ---------------------------------------------------- Before / after */}
      {pair ? (
        <section className="on-night bg-night text-on-night">
          <div className="shell grid gap-14 py-24 md:py-32 lg:grid-cols-[0.8fr_1.4fr] lg:items-center lg:gap-20">
            <div>
              <SectionHeading
                onNight
                eyebrow={home.beforeAfter.eyebrow}
                title={home.beforeAfter.heading}
                lead={home.beforeAfter.lead}
              />
              <Link
                data-reveal
                href={`/projects/${pair.project.slug}`}
                className="mt-10 inline-flex h-12 items-center gap-2 rounded-xs bg-action px-6 text-[15px] font-medium text-on-action transition-colors hover:bg-action-hover"
              >
                See this project
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
            <div data-reveal>
              <BeforeAfterSlider pair={pair} />
            </div>
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------------ Testimonials */}
      {reviews.length > 0 ? (
        <section className="bg-surface">
          <div className="shell py-24 md:py-32">
            <SectionHeading
              center
              eyebrow={home.reviews.eyebrow}
              title={home.reviews.heading}
            />
            <Testimonials reviews={reviews} className="mt-14" />
          </div>
        </section>
      ) : null}

      {/* ----------------------------------------------------- Service areas */}
      <section className="on-night overflow-hidden bg-night text-on-night">
        <Marquee
          items={[
            "Chicago",
            ...towns.filter((t) => t.slug !== "chicago-il").map((t) => t.name),
            "Northwest side",
            "North side",
          ]}
          className="border-b border-night-line py-8 font-display text-[2.6rem] text-on-night/90 md:py-10 md:text-[4.2rem]"
        />
        <div className="shell grid gap-14 py-24 md:py-28 lg:grid-cols-[0.9fr_1.5fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              onNight
              eyebrow={home.areas.eyebrow}
              title={home.areas.heading}
              lead={home.areas.lead}
            />
            <ul data-reveal-stagger className="mt-10 grid grid-cols-2 gap-x-6">
              {towns.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/service-areas/${t.slug}`}
                    className="group flex min-h-12 items-center justify-between border-b border-night-line text-[15px] text-on-night-2 transition-colors hover:text-on-night"
                  >
                    {t.name}
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 text-brand-light opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <AreaMap />
        </div>
      </section>

      {/* --------------------------------------------------------- Resources */}
      <section className="bg-surface">
        <div className="shell py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              eyebrow={home.resources.eyebrow}
              title={home.resources.heading}
              lead={home.resources.lead}
            />
            <Link
              data-reveal
              href="/resources"
              className="group inline-flex items-center gap-2 text-[15px] font-medium"
            >
              All guides
              <ArrowRight
                aria-hidden
                className="size-4 text-brand-ink transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </div>
          <ArticleCards articles={articles.slice(0, 3)} className="mt-14" />
        </div>
      </section>

      <CtaBand position="home_final" text={home.cta.text} />
    </>
  )
}
