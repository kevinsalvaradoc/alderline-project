import { site } from "@/lib/content/site"
import { CallLink, EstimateLink } from "./cta"
import { DesktopNav } from "./desktop-nav"
import { HeaderShell } from "./header-shell"
import { Logo } from "./logo"
import { MobileMenu } from "./mobile-menu"
import { ThemeToggle } from "./theme-toggle"

export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="shell flex h-[72px] items-center gap-10 lg:h-[84px]">
        <Logo variant="header" priority className="h-11 lg:h-[52px]" />
        <DesktopNav />
        <div className="ml-auto hidden items-center gap-1.5 lg:flex">
          <ThemeToggle />
          <CallLink
            position="header"
            tone="quiet"
            size="sm"
            className="px-3 group-data-[solid=false]/header:text-on-night/85 group-data-[solid=false]/header:hover:text-on-night"
          >
            <span className="sr-only">Call </span>
            <span className="hidden tabular xl:inline">
              {site.phone.display}
            </span>
          </CallLink>
          <EstimateLink position="header" size="sm" className="ml-2">
            Request an Estimate
          </EstimateLink>
        </div>
        <MobileMenu />
      </div>
    </HeaderShell>
  )
}
