import Link from "next/link"
import { FacebookLogo, GoogleLogo, InstagramLogo, LinkSimple } from "@phosphor-icons/react/dist/ssr"

import { licenseLine, site } from "@/lib/content/site"
import { primaryNav, serviceMenu } from "@/lib/nav"
import { towns } from "@/lib/content/towns"
import { Logo } from "./logo"

/** Icon for a social profile link, picked from its label or address */
function socialIcon(label: string, href: string) {
  const key = `${label} ${href}`.toLowerCase()
  if (key.includes("facebook")) return FacebookLogo
  if (key.includes("instagram")) return InstagramLogo
  if (key.includes("google") || key.includes("goo.gl")) return GoogleLogo
  return LinkSimple
}

function Column({
  title,
  links,
}: {
  title: string
  links: { name: string; href: string }[]
}) {
  return (
    <div>
      <h2 className="eyebrow text-brand-light">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="link-draw inline-flex min-h-6 items-center text-[15px] text-on-night-2 transition-colors duration-300 hover:text-on-night"
            >
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="on-night border-t border-night-line bg-night text-on-night">
      <div className="shell grid gap-14 pt-20 pb-14 md:pt-24 lg:grid-cols-[1.25fr_2fr]">
        <div className="max-w-sm">
          <Logo variant="reverse" className="h-16" />
          <p className="mt-7 text-[15px] leading-relaxed text-on-night-2">
            Roofing, siding, gutters and interior restoration for homes and businesses
            in Chicago and the surrounding suburbs. Service in English and Spanish.
          </p>
          <dl className="mt-8 space-y-3 text-[15px]">
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>
                <a
                  href={site.phone.href}
                  className="font-display text-[1.75rem] tabular transition-colors hover:text-brand-light"
                >
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Email</dt>
              <dd>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-11 items-center text-on-night-2 underline decoration-night-line underline-offset-4 hover:text-on-night"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            {site.hours ? (
              <div>
                <dt className="sr-only">Hours</dt>
                <dd className="text-on-night-2">{site.hours}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <Column
            title="Services"
            links={serviceMenu.map((s) => ({ name: s.name, href: s.href }))}
          />
          <Column
            title="Service areas"
            links={towns.map((t) => ({
              name: t.name,
              href: `/service-areas/${t.slug}`,
            }))}
          />
          <Column
            title="Company"
            links={[
              ...primaryNav.filter((l) => l.href !== "/service-areas"),
              // Brief v3: Resources in the footer; the storm page is out of navigation
              { name: "Resources", href: "/resources" },
            ]}
          />
        </div>
      </div>
      <div className="border-t border-night-line">
        <div className="shell flex flex-col gap-3 py-7 text-[13px] text-on-night-2 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {site.legalName}.{" "}
            {/* Required by 225 ILCS 335/5; shows only once the official number is set */}
            {licenseLine() ? <span className="text-on-night">{licenseLine()}</span> : null}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {site.social.map((l) => {
              const Icon = socialIcon(l.label, l.href)
              return (
                <a key={l.href} href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 hover:text-on-night md:min-h-6">
                  <Icon aria-hidden weight="fill" className="size-4" />
                  {l.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )
            })}
            <a href={`mailto:${site.email}?subject=Website%20accessibility`} className="inline-flex min-h-11 items-center hover:text-on-night md:min-h-6">
              Accessibility
            </a>
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:text-on-night md:min-h-6">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
