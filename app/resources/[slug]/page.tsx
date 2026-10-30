import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr"

import { articles, getArticle } from "@/lib/content/articles"
import { insights } from "@/lib/content/pages"
import type { ArticleBlock } from "@/lib/content/types"
import { articleSchema } from "@/lib/schema"
import { pageMetadata } from "@/lib/seo"
import { ArticleCards } from "@/components/site/article-cards"
import {
  Breadcrumbs,
  HeroTitle,
  CtaBand,
  Eyebrow,
  HeroBackdrop,
  SectionHeading,
} from "@/components/site/blocks"
import { JsonLd } from "@/components/site/json-ld"

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const a = getArticle(slug)
  return a ? pageMetadata({ ...a.seo, path: `/resources/${a.slug}` }) : {}
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-14 font-display text-[1.9rem] leading-tight text-ink md:text-[2.2rem]">
          {block.text}
        </h2>
      )
    case "h3":
      return (
        <h3 className="mt-10 text-xl font-semibold text-ink">{block.text}</h3>
      )
    case "list":
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="relative pl-7">
              <span
                aria-hidden
                className="absolute top-[0.8em] left-0 h-px w-4 bg-brand"
              />
              {item}
            </li>
          ))}
        </ul>
      )
    case "callout":
      return (
        <p className="my-10 border-y border-l-0 border-line-strong py-8 font-display text-[1.5rem] leading-snug text-ink">
          {block.text}
        </p>
      )
    default:
      return <p className="mt-6">{block.text}</p>
  }
}

export default async function ArticlePage({
  params,
}: PageProps<"/resources/[slug]">) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) notFound()
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3)
  const date = new Date(
    `${a.updated ?? a.published}T12:00:00`
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <>
      <section className="on-night relative isolate overflow-hidden bg-night text-on-night">
        <HeroBackdrop image={a.image} />
        <div className="shell pt-36 pb-16 md:pt-44 md:pb-20">
          <Breadcrumbs
            onNight
            items={[
              { name: "Exterior Insights", path: "/resources" },
              { name: a.title, path: `/resources/${a.slug}` },
            ]}
          />
          <div
            className="hero-fade mt-10"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <Eyebrow onNight>
              {a.topic} · {a.readingMinutes} min read
            </Eyebrow>
          </div>
          <HeroTitle
            lines={[a.title]}
            className="mt-5 max-w-[22ch] font-display text-[2.5rem] leading-[1.05] md:text-[4rem]"
          />
          <p
            className="hero-fade mt-7 max-w-[58ch] text-lg leading-relaxed text-on-night-2"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {a.excerpt}
          </p>
          <p
            className="hero-fade mt-6 text-sm text-on-night-2"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            Alderline Exteriors ·{" "}
            <time dateTime={a.updated ?? a.published}>{date}</time>
          </p>
        </div>
      </section>

      <article className="shell grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_minmax(0,680px)_1fr]">
        <div className="text-lg leading-[1.75] text-ink-2 lg:col-start-2">
          {a.body.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>
        <aside className="lg:sticky lg:top-32 lg:col-start-3 lg:row-start-1 lg:self-start">
          <Eyebrow>Related</Eyebrow>
          <ul className="mt-5 border-t border-line">
            {a.related.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex min-h-14 items-center justify-between border-b border-line text-[15px] font-medium transition-colors hover:text-brand-ink"
                >
                  {r.name}
                  <ArrowUpRight aria-hidden className="size-4 text-brand-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </article>

      {more.length ? (
        <section className="border-t border-line bg-surface">
          <div className="shell py-20 md:py-28">
            <SectionHeading
              eyebrow="Keep reading"
              title="More exterior insights."
            />
            <ArticleCards articles={more} className="mt-12" />
          </div>
        </section>
      ) : null}

      <CtaBand
        position={`article_${a.slug}`}
        title={insights.articleCta.title}
        text={insights.articleCta.text}
      />
      <JsonLd data={articleSchema(a)} />
    </>
  )
}
