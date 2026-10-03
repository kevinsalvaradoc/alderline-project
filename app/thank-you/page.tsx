import Link from "next/link"

import { site } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import { StopList } from "@/components/site/blocks"

export const metadata = pageMetadata({
  title: "Thank You | Alderline Exteriors",
  description: "Your estimate request has been sent.",
  path: "/thank-you",
  noindex: true,
})

const next = [
  { title: "Request received", text: "Your details reached our team." },
  {
    title: "We get in touch",
    text: "We call you back to talk through the project and set a time to inspect.",
  },
  {
    title: "Inspection and estimate",
    text: "Clear findings, photos and a written estimate.",
  },
]

export default function ThankYouPage() {
  return (
    <section className="bg-surface">
      <div className="shell grid gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-display text-[2.4rem] leading-[1.02] font-semibold md:text-[3.25rem]">
            Thanks. Your request is in.
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-2">
            If it is urgent, call{" "}
            <a
              href={site.phone.href}
              className="font-semibold text-ink tabular underline"
            >
              {site.phone.display}
            </a>
            .
          </p>
          <Link
            href="/"
            className="mt-8 inline-block font-medium text-link underline"
          >
            Back to the homepage
          </Link>
        </div>
        <StopList
          items={next}
          className="self-center rounded-3xl bg-soft p-8 md:p-10"
        />
      </div>
    </section>
  )
}
