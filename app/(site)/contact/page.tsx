import { contact } from "@/lib/content/pages"
import { site } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import { Eyebrow, FaqList, PageHero } from "@/components/site/blocks"
import { EstimateForm } from "@/components/site/estimate-form"

export const metadata = pageMetadata({ ...contact.seo, path: "/contact" })

export default function ContactPage() {

  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact"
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
            className="rounded-xs border border-line bg-surface p-6 sm:p-10 md:p-12"
          >
            <h2 className="font-display text-[2rem] leading-tight md:text-[2.4rem]">
              {contact.form.heading}
            </h2>
            <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-ink-2">
              {contact.form.text}
            </p>
            <div className="mt-10">
              <EstimateForm />
            </div>
          </div>

          <aside className="space-y-14">
            {/* Brief v2: navy contact panel */}
            <div className="on-night rounded-xs bg-night p-8 text-on-night md:p-10">
              <h2 className="text-2xl font-bold">Speak with our team</h2>
              <a href={site.phone.href} className="mt-6 block text-[1.75rem] font-bold tabular hover:text-on-night-2">
                {site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="mt-2 inline-flex min-h-11 items-center text-on-night-2 underline underline-offset-4 hover:text-on-night">
                {site.email}
              </a>
              {site.hours ? <p className="mt-6 text-lg font-semibold">{site.hours}</p> : null}
              <p className="mt-6 text-on-night-2">English &amp; Spanish.</p>
              <p className="mt-2 text-on-night-2">Serving {contact.serviceArea.replace(/\.$/, "")}.</p>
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
