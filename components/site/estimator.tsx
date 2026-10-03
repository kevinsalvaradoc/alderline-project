"use client"

import { useEffect, useRef, useState } from "react"
import { X } from "@phosphor-icons/react"

import { track } from "@/lib/analytics"
import { site } from "@/lib/content/site"
import { CallLink, EstimateLink, OPEN_ESTIMATOR_EVENT } from "./cta"

/**
 * Roofr Instant Estimator. Nothing from Roofr loads until the visitor opens
 * the dialog, so it costs nothing on PageSpeed (brief 7.3).
 */
export function EstimatorDialog() {
  const ref = useRef<HTMLDialogElement>(null)
  const [mounted, setMounted] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    function onOpen(e: Event) {
      const position =
        (e as CustomEvent<{ position?: string }>).detail?.position ?? "unknown"
      setMounted(true)
      ref.current?.showModal()
      track("estimator_open", { position })
    }
    // Roofr may post a completion message from the embed. Origin-checked.
    function onMessage(e: MessageEvent) {
      if (!/(^|\.)roofr\.com$/.test(new URL(e.origin).hostname)) return
      const data = typeof e.data === "string" ? e.data : JSON.stringify(e.data)
      if (/complete|submitted|lead/i.test(data)) {
        track("estimator_complete", { position: "estimator" })
      }
    }
    window.addEventListener(OPEN_ESTIMATOR_EVENT, onOpen)
    window.addEventListener("message", onMessage)
    return () => {
      window.removeEventListener(OPEN_ESTIMATOR_EVENT, onOpen)
      window.removeEventListener("message", onMessage)
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="estimator-title"
      onClick={(e) => {
        // Backdrop click, or following a link out of the dialog
        if (
          e.target === ref.current ||
          (e.target as HTMLElement).closest("a[href^='/']")
        ) {
          ref.current?.close()
        }
      }}
      className={`estimator m-auto w-[min(760px,calc(100vw-1.5rem))] ${site.roofrEstimatorUrl ? "h-[min(820px,calc(100dvh-1.5rem))]" : "max-h-[calc(100dvh-1.5rem)]"} max-w-none overflow-hidden rounded-2xl bg-surface p-0 text-ink shadow-[0_40px_80px_-30px_rgba(15,18,22,0.4)] backdrop:bg-[var(--scrim)] backdrop:backdrop-blur-sm`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-4 border-b border-line px-6 py-4">
          <h2
            id="estimator-title"
            className="font-display text-lg font-semibold md:text-xl"
          >
            Instant Roof Estimate
          </h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="ml-auto grid size-11 place-items-center rounded-md transition-colors hover:bg-muted"
          >
            <X weight="bold" className="size-5" aria-hidden />
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div className="relative flex-1 overflow-y-auto">
          {mounted && site.roofrEstimatorUrl ? (
            <>
              {!loaded ? <EstimatorSkeleton /> : null}
              <iframe
                src={site.roofrEstimatorUrl}
                title="Roofr Instant Roof Estimate"
                onLoad={() => setLoaded(true)}
                className="absolute inset-0 size-full border-0"
                allow="geolocation"
              />
            </>
          ) : (
            <EstimatorPending />
          )}
        </div>
      </div>
    </dialog>
  )
}

function EstimatorSkeleton() {
  return (
    <div aria-hidden className="space-y-5 p-6 md:p-10">
      <div className="h-7 w-2/3 animate-pulse rounded-md bg-muted" />
      <div className="h-4 w-full animate-pulse rounded bg-muted" />
      <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
      <div className="mt-8 h-14 w-full animate-pulse rounded-md bg-muted" />
      <div className="h-64 w-full animate-pulse rounded-lg bg-muted" />
    </div>
  )
}

/** Shown until the client's Roofr pricing is configured (brief 12 and 13). */
function EstimatorPending() {
  const steps = [
    "Enter your address",
    "Your roof is measured from satellite imagery",
    "See an estimated price range for your roof",
  ]
  return (
    <div className="p-6 md:p-10">
      <p className="max-w-[52ch] text-lg leading-relaxed text-ink-2">
        The online estimator is being set up with Alderline&apos;s pricing. Once
        it is live, it works in three stops:
      </p>
      <ol className="mt-8 grid gap-5">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-4">
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-tint text-sm font-semibold text-link"
            >
              {i + 1}
            </span>
            <span className="text-[17px] font-medium">{step}</span>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-ink-2">
        In the meantime, call us or send a request and we will get back to you
        with an estimate.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <CallLink position="estimator_pending" size="lg" />
        <EstimateLink position="estimator_pending" size="lg" />
      </div>
    </div>
  )
}
