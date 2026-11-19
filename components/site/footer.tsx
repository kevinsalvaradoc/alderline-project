import Link from "next/link"

import { coreServices, site } from "@/lib/content/site"
import { primaryNav, roofingLinks } from "@/lib/nav"
import { towns } from "@/lib/content/towns"
import { Logo } from "./logo"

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
              className="link-draw text-[15px] text-on-night-2 transition-colors duration-300 hover:text-on-night"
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
    <footer className="on-night bg-night text-on-night">
      <div className="shell grid gap-14 pt-20 pb-14 md:pt-24 lg:grid-cols-[1.25fr_2fr]">
        <div className="max-w-sm">
          <Logo variant="reverse" className="h-16" />
          <p className="mt-7 text-[15px] leading-relaxed text-on-night-2">
            Roofing, siding, gutters, and storm restoration for residential and
            commercial properties across Chicago&apos;s north and northwest side
            and surrounding suburbs.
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
                  className="text-on-night-2 underline decoration-night-line underline-offset-4 hover:text-on-night"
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
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <Column
            title="Services"
            links={coreServices.map((s) => ({ name: s.name, href: s.href }))}
          />
          <Column title="Roofing" links={[...roofingLinks]} />
          <Column
            title="Service areas"
            links={towns.map((t) => ({
              name: t.name,
              href: `/service-areas/${t.slug}`,
            }))}
          />
          <Column title="Company" links={primaryNav} />
        </div>
      </div>
      {/* Wordmark: letters rise as the page ends */}
      <div aria-hidden className="shell overflow-hidden">
        <p
          data-chars-rise
          className="font-display text-[22vw] leading-[0.82] tracking-[-0.03em] whitespace-nowrap text-night-line select-none lg:text-[19.5vw] 2xl:text-[16rem]"
        >
          Alderline
        </p>
      </div>
      <div className="border-t border-night-line">
        <div className="shell flex flex-col gap-3 py-7 text-[13px] text-on-night-2 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {site.legalName}.{" "}
            {/* Required by 225 ILCS 335/5; shows as soon as the number is set */}
            {site.licenseNumber ? (
              <span className="whitespace-nowrap">
                Illinois roofing license{" "}
                <span className="text-on-night tabular">
                  #{site.licenseNumber}
                </span>
                {site.licenseeName ? ` (${site.licenseeName})` : null}
              </span>
            ) : null}
          </p>
          <Link href="/privacy-policy" className="hover:text-on-night">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
