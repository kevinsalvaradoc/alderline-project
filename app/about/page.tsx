import { about } from "@/lib/content/pages"
import { site } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import {
  CtaBand,
  PageHero,
  SectionHeading,
  PointList,
} from "@/components/site/blocks"
import { Paragraphs, Text } from "@/components/site/rich-text"

export const metadata = pageMetadata({ ...about.seo, path: "/about" })

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        heading={about.heading}
        intro={about.intro}
        image="about"
        position="about"
      />

      <section className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading title="Our story" />
        <div>
          <Paragraphs
            items={about.story}
            className="max-w-[64ch] text-lg leading-relaxed text-ink-2"
          />
          <figure data-reveal className="mt-10 rounded-2xl bg-soft p-7 md:p-9">
            <blockquote className="text-xl leading-relaxed font-medium text-ink">
              <p>&ldquo;{site.mission}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-4 text-sm text-ink-3">
              Why Alderline exists
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-soft">
        <div className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            title="What you can expect"
            className="lg:sticky lg:top-32 lg:self-start"
          />
          <PointList items={about.expect} columns />
        </div>
      </section>

      <section className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading title={about.oneCompany.heading} />
        <div>
          <p className="max-w-[60ch] text-lg leading-relaxed text-ink-2">
            {about.oneCompany.text}
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {["Roofing", "Siding", "Gutters", "Storm restoration"].map((s) => (
              <li
                key={s}
                className="rounded-full border border-line bg-surface px-4 py-2 text-[15px] font-medium text-ink-2"
              >
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-lg text-ink-2">
            <Text>{about.close}</Text>
          </p>
        </div>
      </section>

      <CtaBand position="about_final" />
    </>
  )
}
