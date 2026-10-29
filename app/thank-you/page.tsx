import Link from "next/link"
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr"

import { contact } from "@/lib/content/pages"
import { site } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import {
  Eyebrow,
  HeroTitle,
  NumberedPoints,
  HeroBackdrop,
} from "@/components/site/blocks"

export const metadata = pageMetadata({
  title: "Thank You | Alderline Exteriors",
  description: "Your estimate request has been sent.",
  path: "/thank-you",
  noindex: true,
})

export default function ThankYouPage() {
  return (
    <>
      <section className="on-night relative isolate overflow-hidden bg-night text-on-night">
        <HeroBackdrop image="evening" />
        <div className="shell pt-40 pb-20 md:pt-48 md:pb-28">
          <div
            className="hero-fade"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            <Eyebrow onNight>Request received</Eyebrow>
          </div>
          <HeroTitle
            lines={["Thank you. We have your request."]}
            className="mt-6 max-w-[16ch] font-display text-[2.8rem] leading-[1.03] md:text-[4.6rem]"
          />
          <p
            className="hero-fade mt-7 max-w-[52ch] text-lg leading-relaxed text-on-night-2"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            We will be in touch shortly. If it is urgent, call{" "}
            <a
              href={site.phone.href}
              className="font-semibold text-on-night tabular underline decoration-brand-light underline-offset-4"
            >
              {site.phone.display}
            </a>
            .
          </p>
        </div>
      </section>
      <section className="shell py-20 md:py-28">
        <NumberedPoints items={contact.next} />
        <Link
          href="/"
          className="group mt-16 inline-flex items-center gap-2 text-[15px] font-medium"
        >
          <ArrowLeft
            aria-hidden
            className="size-4 text-brand-ink transition-transform duration-500 group-hover:-translate-x-1"
          />
          Back to the homepage
        </Link>
      </section>
    </>
  )
}
