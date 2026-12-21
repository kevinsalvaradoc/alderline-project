import { articles } from "@/lib/content/articles"
import { insights } from "@/lib/content/pages"
import { pageMetadata } from "@/lib/seo"
import { ArticleCards } from "@/components/site/article-cards"
import { CtaBand, PageHero } from "@/components/site/blocks"

export const metadata = pageMetadata({ ...insights.seo, path: "/resources" })

export default function ResourcesPage() {
  // Only categories that have published articles are listed
  const topics = insights.categories.filter((c) =>
    articles.some((a) => a.topic === c)
  )
  return (
    <>
      <PageHero
        crumbs={[{ name: "Exterior Insights", path: "/resources" }]}
        eyebrow="Exterior Insights"
        heading={insights.heading}
        intro={insights.intro}
        image="roofing"
        position="resources"
        actions={false}
      />
      <section className="shell py-20 md:py-28" aria-labelledby="articles-heading">
        <h2 id="articles-heading" className="sr-only">Articles</h2>
        <div
          data-reveal
          className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line pb-6"
        >
          <p className="eyebrow text-[11px] text-ink-3">Topics</p>
          <ul className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <li
                key={t}
                className="rounded-xs border border-line-strong px-3 py-1.5 text-[13px] text-ink-2"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        <ArticleCards articles={articles} className="mt-12" />
      </section>
      <CtaBand
        position="resources_final"
        title={insights.cta.title}
        text={insights.cta.text}
      />
    </>
  )
}
