import { Eyebrow, HeroTitle, HeroBackdrop } from "@/components/site/blocks"
import { RouteCta } from "@/components/site/route-cta"
import { ServiceCards } from "@/components/site/service-cards"

export function NotFoundView() {
  return (
    <>
      <section className="on-night relative isolate overflow-hidden bg-night text-on-night">
        {/* No preload: Next renders this view with every page as the 404 fallback */}
        <HeroBackdrop image="estate" preload={false} />
        <div className="shell pt-40 pb-20 md:pt-48 md:pb-28">
          <Eyebrow onNight>Page not found</Eyebrow>
          <HeroTitle
            lines={["We could not find that page."]}
            className="mt-6 max-w-[18ch] font-display text-[2.8rem] leading-[1.03] md:text-[4.6rem]"
          />
          <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-on-night-2">
            It may have moved. Start with one of our services, or get in touch.
          </p>
          <RouteCta position="404" onNight className="mt-10" />
        </div>
      </section>
      <section className="shell py-20 md:py-28">
        <ServiceCards />
      </section>
    </>
  )
}
