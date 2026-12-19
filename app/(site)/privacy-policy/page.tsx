import { site } from "@/lib/content/site"
import { pageMetadata } from "@/lib/seo"
import { Breadcrumbs, HeroTitle, HeroBackdrop } from "@/components/site/blocks"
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
      "When you request an estimate we collect the details you enter: your name, phone number, ZIP code, the services you are interested in (and, for roofing, the type of work), your email address if you give one, and any project details. We record the date and time of the request. We also record the page you first landed on, the campaign tags and ad click identifiers in that link (such as UTM source, medium and campaign, or a Google click ID) and the referring website, so we know how people find us. To prevent spam we keep a one-way scrambled (hashed) version of your IP address, not the address itself.",
      "Like most websites, we use Google Analytics to understand how the site is used. It collects information such as pages viewed, device type and approximate location, using cookies. If we advertise online, we may also use Google and Meta measurement tags to see which ads lead to estimate requests.",
    ],
  },
  {
    heading: "Where your request is stored",
    body: [
      "Your request is saved in the website's secure admin system, which only our team can access, and sent to our team by email. If you gave an email address, you receive a confirmation email. The website and its database are hosted by Vercel and Neon, and emails are sent through Resend. If we connect an estimating or customer management system (such as Roofr), your request is also sent there, and we will update this policy when we do.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your details to respond to your request, schedule inspections, prepare estimates and carry out the work you hire us for. We only collect what we need to respond to your inquiry, and we do not sell your information.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "We share your information only with the service providers that run the website and send its emails (Vercel, Neon and Resend), which process it on our behalf, with Google for website analytics and, if we advertise online, with Google and Meta for ad measurement. We do not sell your information. We may also disclose information when the law requires it.",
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
      "Effective December 18, 2026.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <section className="on-night relative isolate overflow-hidden bg-night text-on-night">
        <HeroBackdrop image="about" />
        <div className="shell pt-36 pb-16 md:pt-44 md:pb-20">
          <Breadcrumbs
            onNight
            items={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
          />
          <HeroTitle
            lines={["Privacy Policy"]}
            className="mt-10 font-display text-[2.6rem] leading-[1.04] md:text-[4rem]"
          />
        </div>
      </section>
      <section className="shell max-w-4xl py-16 md:py-24">
        <div className="space-y-14">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-[1.75rem] leading-tight">
                {s.heading}
              </h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-2">
                {s.body.map((p) => (
                  <p key={p}>
                    <Text>{p}</Text>
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
