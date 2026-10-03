import { CallLink, EstimateLink, EstimatorTrigger } from "./cta"
import { DesktopNav } from "./desktop-nav"
import { Logo } from "./logo"
import { MobileMenu } from "./mobile-menu"
import { ThemeToggle } from "./theme-toggle"

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur-xl">
      <div className="shell flex h-16 items-center gap-8 lg:h-[72px]">
        <Logo priority className="h-10 lg:h-12" />
        <DesktopNav />
        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <CallLink
            position="header"
            tone="quiet"
            size="sm"
            className="px-2 xl:px-3"
          >
            <span className="sr-only xl:not-sr-only xl:tabular">
              (773) 453-4770
            </span>
            <span className="sr-only">Call Alderline Exteriors</span>
          </CallLink>
          <EstimateLink position="header" tone="outline" size="sm" icon={false}>
            <span className="xl:hidden">Get an Estimate</span>
            <span className="hidden xl:inline">Request an Estimate</span>
          </EstimateLink>
          <EstimatorTrigger position="header" size="sm" icon={false} />
        </div>
        <MobileMenu />
      </div>
    </header>
  )
}
