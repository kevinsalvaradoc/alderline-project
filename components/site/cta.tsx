"use client"

import Link from "next/link"
import { ArrowRight, Phone, Ruler } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import { track } from "@/lib/analytics"
import { site } from "@/lib/content/site"
import type { ServiceId } from "@/lib/content/types"
import { actionStyles, type ActionStyleProps } from "./button-styles"

type CtaProps = ActionStyleProps & {
  position: string
  className?: string
  children?: React.ReactNode
  icon?: boolean
  /** Pull toward the pointer (fine pointers only, see MotionRoot) */
  magnetic?: boolean
}

export const OPEN_ESTIMATOR_EVENT = "alderline:open-estimator"

export function CallLink({
  position,
  className,
  tone = "outline",
  size,
  children,
  icon = true,
  magnetic,
}: CtaProps) {
  return (
    <a
      href={site.phone.href}
      data-tracked
      data-magnetic={magnetic || undefined}
      onClick={() => track("call_click", { position })}
      className={cn(actionStyles({ tone, size }), className)}
    >
      {icon ? <Phone weight="regular" aria-hidden /> : null}
      {children ?? (
        <>
          <span className="sr-only">Call </span>
          <span className="tabular">{site.phone.display}</span>
        </>
      )}
    </a>
  )
}

export function EstimateLink({
  position,
  className,
  tone = "action",
  size,
  children,
  icon = true,
  magnetic,
  service,
  roofType,
  href,
}: CtaProps & {
  service?: ServiceId
  /** Roofing section buttons (brief v3): pre-selects the roof type on the form */
  roofType?: string
  /** Overrides the contact page, e.g. "#estimate" on a landing page */
  href?: string
}) {
  return (
    <Link
      href={
        href ??
        (service
          ? `/contact?service=${service}${roofType ? `&roof=${encodeURIComponent(roofType)}` : ""}#estimate`
          : "/contact#estimate")
      }
      data-magnetic={magnetic || undefined}
      onClick={() =>
        track("cta_click", { position, label: "request_estimate" })
      }
      className={cn(actionStyles({ tone, size }), className)}
    >
      {children ?? "Request a Free Estimate"}
      {icon ? (
        <ArrowRight
          weight="regular"
          aria-hidden
          className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1"
        />
      ) : null}
    </Link>
  )
}

/**
 * Opens the Roofr Instant Estimator dialog. Without JavaScript it falls back
 * to the estimator section on the contact page.
 */
export function EstimatorTrigger({
  position,
  className,
  tone = "action",
  size,
  children,
  icon = true,
}: CtaProps) {
  return (
    <a
      href="/contact#instant-estimate"
      onClick={(e) => {
        e.preventDefault()
        track("cta_click", { position, label: "instant_estimate" })
        window.dispatchEvent(
          new CustomEvent(OPEN_ESTIMATOR_EVENT, { detail: { position } })
        )
      }}
      aria-haspopup="dialog"
      className={cn(actionStyles({ tone, size }), className)}
    >
      {icon ? <Ruler weight="bold" aria-hidden /> : null}
      {children ?? "Instant Roof Estimate"}
    </a>
  )
}
