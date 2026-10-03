import { site } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import { Breadcrumbs } from "@/components/site/blocks"
import { Text } from "@/components/site/rich-text"

export const metadata = pageMetadata({
  title: "Privacy Policy | Alderline Exteriors",
  description:
    "How Alderline Exteriors LLC collects, uses and protects the information you share through alderlineexteriors.com.",
  path: "/privacy-policy",
})

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "What we collect",
    body: [
      "When you request an estimate we collect the details you enter: your name, phone number, property address, the service you need and any message. We also record the page you first landed on, the campaign tags in that link (UTM source, medium and campaign) and the referring website, so we know how people find us.",
      "If you use the Instant Roof Estimate, the address and contact details you enter are collected by Roofr, the estimating and CRM software we use, under its own privacy policy.",
      "Like most websites, we use Google Analytics to understand how the site is used. It collects information such as pages viewed, device type and approximate location, using cookies.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your details to respond to your request, schedule inspections, prepare estimates and carry out the work you hire us for. We do not sell your information.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "Your request is stored in Roofr, our customer management system, and sent to our team by email through Resend. These providers process information on our behalf. We may also disclose information when the law requires it.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can ask us to see, correct or delete the information we hold about you by emailing support@alderlineexteriors.com. You can block or delete cookies in your browser settings, and opt out of Google Analytics with Google's browser add-on.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `${site.legalName}. Email ${site.email} or call ${site.phone.display}.`,
      "[Effective date and legal review pending.]",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <section className="bg-surface">
      <div className="shell max-w-4xl py-12 md:py-20">
        <Breadcrumbs
          items={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
        />
        <h1 className="mt-6 font-display text-[2.4rem] leading-[1.02] font-semibold md:text-[3.25rem]">
          Privacy Policy
        </h1>
        <div className="mt-12 space-y-12">
          {sections.map((s) => (
            <section key={s.heading} className="border-t border-line pt-8">
              <h2 className="text-xl font-semibold">{s.heading}</h2>
              <div className="mt-4 max-w-[68ch] space-y-4 leading-relaxed text-ink-2">
                {s.body.map((p) => (
                  <p key={p}>
                    <Text>{p}</Text>
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
