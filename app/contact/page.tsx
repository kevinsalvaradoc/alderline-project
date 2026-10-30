import Link from "next/link"
import { Suspense } from "react"
import {
  Clock,
  EnvelopeSimple,
  MapPin,
  Phone,
} from "@phosphor-icons/react/dist/ssr"

import { contact } from "@/lib/content/pages"
import { site } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import { Eyebrow, FaqList, PageHero } from "@/components/site/blocks"
import { EstimateForm } from "@/components/site/estimate-form"

export const metadata = pageMetadata({ ...contact.seo, path: "/contact" })

export default function ContactPage() {
  const details = [
    {
      icon: Phone,
      label: "Call",
      value: (
        <a
          href={site.phone.href}
          className="font-display text-[1.6rem] tabular transition-colors hover:text-brand-ink"
        >
          {site.phone.display}
        </a>
      ),
    },
    {
      icon: EnvelopeSimple,
      label: "Email",
      value: (
        <a
          href={`mailto:${site.email}`}
          className="break-all underline decoration-line-strong underline-offset-4 hover:decoration-brand"
        >
          {site.email}
        </a>
      ),
    },
    ...(site.hours
      ? [{ icon: Clock, label: "Hours", value: <>{site.hours}</> }]
      : []),
    {
      icon: MapPin,
      label: "Service area",
      value: (
        <>
          {site.address.public
            ? `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`
            : contact.serviceArea}{" "}
          <Link
            href="/service-areas"
            className="mt-2 block text-[15px] font-medium text-brand-ink underline decoration-current/30 underline-offset-4"
          >
            See our service areas
          </Link>
        </>
      ),
    },
  ]

  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Request an estimate"
        heading={contact.heading}
        intro={contact.intro}
        image="contact"
        position="contact"
        actions={false}
      />

      <section className="relative">
        <div className="shell grid gap-16 py-20 md:py-28 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div
            id="estimate"
            data-reveal
            className="scroll-mt-28 rounded-xs border border-line bg-surface p-6 sm:p-10 md:p-12"
          >
            <h2 className="font-display text-[2rem] leading-tight md:text-[2.4rem]">
              {contact.form.heading}
            </h2>
            <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-ink-2">
              {contact.form.text}
            </p>
            <div className="mt-10">
              <Suspense>
                <EstimateForm />
              </Suspense>
            </div>
          </div>

          <aside className="space-y-14">
            <div data-reveal>
              <Eyebrow>Reach us directly</Eyebrow>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {details.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="grid grid-cols-[24px_1fr] gap-x-5 py-6"
                  >
                    <dt className="eyebrow col-start-2 text-[11px] text-ink-3">
                      <Icon
                        weight="light"
                        className="absolute -ml-11 size-6 text-brand-ink"
                        aria-hidden
                      />
                      {label}
                    </dt>
                    <dd className="col-start-2 mt-2 leading-relaxed text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-reveal>
              <Eyebrow>What happens next</Eyebrow>
              <ol className="mt-6 space-y-6">
                {contact.next.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[32px_1fr] gap-4">
                    <span className="font-display text-brand-ink tabular">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="mt-1 leading-relaxed text-ink-2">
                        {s.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
      <div className="border-t border-line">
        <FaqList faqs={contact.faqs} />
      </div>
    </>
  )
}
