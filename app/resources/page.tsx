import { articles } from "@/lib/content/articles"
import { pageMetadata } from "@/lib/seo"
import { ArticleCards } from "@/components/site/article-cards"
import { CtaBand, PageHero } from "@/components/site/blocks"

export const metadata = pageMetadata({
  title: "Homeowner Guides | Roofing, Siding & Storm Damage | Alderline",
  description:
    "Plain-language guides for Chicago-area homeowners: what decides roof replacement cost, shingle vs flat roofs, and what to do after hail or wind damage.",
  path: "/resources",
})

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Resources", path: "/resources" }]}
        eyebrow="Homeowner guides"
        heading="Know what you are buying."
        intro="Plain-language guides on roofs, siding, gutters and storm damage, written for Chicago-area homes."
        image="roofing"
        position="resources"
        actions={false}
      />
      <section className="shell py-20 md:py-28">
        <ArticleCards articles={articles} />
      </section>
      <CtaBand position="resources_final" />
    </>
  )
}
