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
import { Breadcrumbs, FaqList, Photo } from "@/components/site/blocks"
import { CallLink, EstimatorTrigger } from "@/components/site/cta"
import { EstimateForm } from "@/components/site/estimate-form"
import { Text } from "@/components/site/rich-text"

export const metadata = pageMetadata({ ...contact.seo, path: "/contact" })

export default function ContactPage() {
  const details = [
    {
      icon: Phone,
      label: "Business line",
      value: (
        <a
          href={site.phone.href}
          className="font-semibold tabular hover:text-link"
        >
          {site.phone.display}
        </a>
      ),
    },
    {
      icon: EnvelopeSimple,
      label: "Email",
      value: (
        <a href={`mailto:${site.email}`} className="break-all hover:text-link">
          {site.email}
        </a>
      ),
    },
    {
      icon: Clock,
      label: "Hours",
      value: <Text>{site.hours ?? "[Business hours pending]"}</Text>,
    },
    {
      icon: MapPin,
      label: "Service area",
      value: site.address.public
        ? `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`
        : site.serviceAreaText,
    },
  ]

  return (
    <>
      <section className="bg-surface">
        <div className="shell grid gap-14 py-10 md:py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
            <h1 className="mt-6 font-display text-[2.4rem] leading-[1.02] font-semibold md:text-[3.25rem]">
              {contact.heading}
            </h1>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-2">
              {contact.intro}
            </p>
            <div id="estimate" className="mt-10 scroll-mt-28">
              <Suspense>
                <EstimateForm />
              </Suspense>
            </div>
          </div>

          <aside className="space-y-6 lg:pt-16">
            <div
              id="instant-estimate"
              className="scroll-mt-28 rounded-2xl bg-blue-tint p-7"
            >
              <h2 className="font-display text-2xl font-semibold">
                Want a number now?
              </h2>
              <p className="mt-2 leading-relaxed text-ink-2">
                The Instant Roof Estimate measures your roof from satellite
                imagery and shows an estimated price range.
              </p>
              <EstimatorTrigger
                position="contact_aside"
                size="lg"
                className="mt-6 w-full"
              />
            </div>

            <dl className="divide-y divide-line rounded-2xl border border-line bg-surface">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4 p-5">
                  <Icon
                    weight="bold"
                    className="mt-0.5 size-5 shrink-0 text-link"
                    aria-hidden
                  />
                  <div>
                    <dt className="text-sm font-medium text-ink-3">{label}</dt>
                    <dd className="mt-1 leading-relaxed text-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <Photo
              image="contact"
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="hidden aspect-[4/3] lg:block"
            />
            <CallLink
              position="contact_aside"
              size="lg"
              className="w-full lg:hidden"
            />
          </aside>
        </div>
      </section>
      <FaqList faqs={contact.faqs} />
    </>
  )
}
