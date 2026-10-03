import { cn } from "@/lib/utils"
import { site } from "@/lib/content/site"
import { CallLink, EstimateLink, EstimatorTrigger } from "./cta"

type Props = {
  position: string
  className?: string
  /** Show the phone as a quiet text link under the buttons (default) or as a third button */
  call?: "link" | "button"
}

/**
 * The three actions: Instant Roof Estimate (primary), Request an Estimate,
 * and a call link.
 */
export function RouteCta({ position, className, call = "link" }: Props) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <EstimatorTrigger position={position} size="lg" />
        <EstimateLink position={position} tone="outline" size="lg" />
        {call === "button" ? (
          <CallLink position={position} tone="outline" size="lg" />
        ) : null}
      </div>
      {call === "link" ? (
        <p className="text-[15px] text-ink-3">
          Prefer to talk?{" "}
          <CallLink
            position={`${position}_text`}
            tone="quiet"
            icon={false}
            className="h-auto p-0 font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            Call {site.phone.display}
          </CallLink>
        </p>
      ) : null}
    </div>
  )
}
