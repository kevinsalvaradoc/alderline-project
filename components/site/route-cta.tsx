import { cn } from "@/lib/utils"
import { site } from "@/lib/content/site"
import type { ServiceId } from "@/lib/content/types"
import { CallLink, EstimateLink, EstimatorTrigger } from "./cta"

type Props = {
  position: string
  className?: string
  /** Light text and hairlines for night bands and photos */
  onNight?: boolean
  service?: ServiceId
}

/**
 * The page actions: Request an Estimate (primary, brand) and Call. The
 * Instant Roof Estimate joins as a third action once
 * site.features.instantEstimator is switched on.
 */
export function RouteCta({ position, className, onNight, service }: Props) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <EstimateLink
        position={position}
        service={service}
        size="lg"
        magnetic
      />
      {site.features.instantEstimator ? (
        <EstimatorTrigger
          position={position}
          tone={onNight ? "night" : "outline"}
          size="lg"
        />
      ) : null}
      <CallLink
        position={position}
        tone={onNight ? "night" : "outline"}
        size="lg"
      >
        <span className="sr-only">Call </span>
        <span className="tabular">{site.phone.display}</span>
      </CallLink>
    </div>
  )
}
