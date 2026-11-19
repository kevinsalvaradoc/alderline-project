import Link from "next/link"
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr"

import { cn } from "@/lib/utils"
import { getProject } from "@/lib/content/projects"
import { site } from "@/lib/content/site"
import type { Point, SalesSections } from "@/lib/content/types"
import { BeforeAfterSlider } from "./before-after"
import { SectionHeading } from "./blocks"
import { Paragraphs, Text } from "./rich-text"

/**
 * A real project result: before/after on the right, what was done on the
 * left. Renders nothing if the project or its before/after pair is missing,
 * so it can never show stock as a project.
 */
export function ProofBlock({
  proof,
  className,
}: {
  proof: NonNullable<SalesSections["proof"]>
  className?: string
}) {
  const project = getProject(proof.projectSlug)
  const pair = project?.beforeAfter?.[0]
  if (!project || !pair) return null
  return (
    <section className={cn("bg-surface", className)}>
      <div className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-[0.8fr_1.4fr] lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            eyebrow={proof.eyebrow}
            title={proof.heading}
            lead={proof.lead}
          />
          <ul data-reveal-stagger className="mt-10 border-t border-line">
            {project.scope.slice(0, 4).map((s) => (
              <li
                key={s}
                className="flex min-h-12 items-center gap-3 border-b border-line text-[16px]"
              >
                <Check aria-hidden className="size-4 shrink-0 text-brand-ink" />
                {s}
              </li>
            ))}
          </ul>
          <Link
            data-reveal
            href={`/projects/${project.slug}`}
            className="group mt-8 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-brand-ink"
          >
            See this project
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-500 group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div data-reveal>
          <BeforeAfterSlider pair={pair} />
        </div>
      </div>
    </section>
  )
}

/** What the customer receives, as a checked list. The warranty joins once it is verified. */
export function Deliverables({
  deliverables,
}: {
  deliverables: NonNullable<SalesSections["deliverables"]>
}) {
  const items: Point[] = [
    ...deliverables.items,
    ...(site.warrantyText
      ? [{ title: "A written warranty", text: site.warrantyText }]
      : []),
  ]
  return (
    <section className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
      <SectionHeading
        eyebrow={deliverables.eyebrow}
        title={deliverables.heading}
        lead={deliverables.lead}
        className="lg:sticky lg:top-36 lg:self-start"
      />
      <ul data-reveal-stagger className="grid gap-x-10 sm:grid-cols-2">
        {items.map((d) => (
          <li
            key={d.title}
            className="flex gap-4 border-t border-line-strong py-7"
          >
            <span
              aria-hidden
              className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-brand/40 text-brand-ink"
            >
              <Check weight="bold" className="size-3.5" />
            </span>
            <span>
              <span className="block text-lg font-semibold">{d.title}</span>
              <span className="mt-1.5 block max-w-[44ch] text-[17px] leading-relaxed text-ink-2">
                <Text>{d.text}</Text>
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * Property protection and how surprises are handled, side by side on a night
 * band: the two questions homeowners ask right before they sign.
 */
export function Assurance({
  protection,
  unexpected,
}: Pick<SalesSections, "protection" | "unexpected">) {
  const panels = [protection, unexpected].filter(Boolean)
  if (!panels.length) return null
  return (
    <section className="on-night bg-night text-on-night">
      <div
        data-reveal-stagger
        className={cn(
          "shell grid gap-6 py-20 md:py-28",
          panels.length > 1 && "lg:grid-cols-2"
        )}
      >
        {protection ? (
          <article className="rounded-xs border border-night-line bg-night-2 p-8 md:p-11">
            <h2 className="font-display text-[1.9rem] leading-tight md:text-[2.4rem]">
              {protection.heading}
            </h2>
            <Paragraphs
              items={protection.body}
              className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-on-night-2"
            />
            {protection.items?.length ? (
              <ul className="mt-8 space-y-3 border-t border-night-line pt-7">
                {protection.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-[16px] leading-snug text-on-night"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-brand-light"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ) : null}
        {unexpected ? (
          <article className="rounded-xs border border-night-line bg-night-2 p-8 md:p-11">
            <h2 className="font-display text-[1.9rem] leading-tight md:text-[2.4rem]">
              {unexpected.heading}
            </h2>
            <Paragraphs
              items={unexpected.body}
              className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-on-night-2"
            />
            {unexpected.policy ? (
              <p className="mt-8 border-t border-night-line pt-7 text-[16px] leading-relaxed text-on-night">
                <Text>{unexpected.policy}</Text>
              </p>
            ) : null}
          </article>
        ) : null}
      </div>
    </section>
  )
}
