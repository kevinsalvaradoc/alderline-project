import Link from "next/link"

import { coreServices, site } from "@/lib/content/site"
import { roofingLinks } from "@/lib/nav"
import { towns } from "@/lib/content/towns"
import { Logo } from "./logo"
import { Text } from "./rich-text"

const company = [
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Service Areas", href: "/service-areas" },
  { name: "Contact", href: "/contact" },
]

function Column({
  title,
  links,
}: {
  title: string
  links: { name: string; href: string }[]
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-[15px] text-ink-2 transition-colors hover:text-ink"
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
    <footer className="border-t border-line bg-soft text-ink">
      <div className="shell grid gap-12 pt-16 pb-12 md:pt-20 lg:grid-cols-[1.2fr_2fr]">
        <div className="max-w-sm">
          <Logo className="h-14" />
          <p className="mt-6 text-[15px] leading-relaxed text-ink-2">
            Roofing, siding, gutters and storm restoration, coordinated by one
            team on Chicago&apos;s northwest side.
          </p>
          <dl className="mt-8 space-y-3 text-[15px]">
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>
                <a
                  href={site.phone.href}
                  className="text-xl font-semibold tabular hover:text-link"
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
                  className="text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Hours</dt>
              <dd className="text-ink-2">
                <Text>{site.hours ?? "[Business hours pending]"}</Text>
              </dd>
            </div>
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
          <Column title="Company" links={company} />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-6 text-[13px] text-ink-3 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {site.legalName}.{" "}
            <span className="whitespace-nowrap">
              Illinois roofing license{" "}
              {site.licenseNumber ? (
                <span className="text-ink tabular">#{site.licenseNumber}</span>
              ) : (
                <Text>[number pending]</Text>
              )}
            </span>
          </p>
          <Link href="/privacy-policy" className="hover:text-ink">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
