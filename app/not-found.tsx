import Link from "next/link"

import { coreServices } from "@/lib/content/site"
import { RouteCta } from "@/components/site/route-cta"

export default function NotFound() {
  return (
    <section className="bg-surface">
      <div className="shell py-16 md:py-24">
        <p className="text-sm font-medium text-link">Page not found</p>
        <h1 className="mt-4 max-w-[18ch] font-display text-[2.4rem] leading-[1.02] font-semibold md:text-[3.25rem]">
          We could not find that page.
        </h1>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-2">
          The page may have moved. Try one of these, or get in touch.
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {[
            { name: "Home", href: "/" },
            ...coreServices,
            { name: "Contact", href: "/contact" },
          ].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="font-medium underline decoration-line-strong underline-offset-4 hover:text-link hover:decoration-link"
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
        <RouteCta position="404" className="mt-14 max-w-4xl" />
      </div>
    </section>
  )
}
