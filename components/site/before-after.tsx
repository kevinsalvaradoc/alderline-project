"use client"

import Image from "next/image"
import { useId, useState } from "react"
import { CaretLeft, CaretRight } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import type { BeforeAfter } from "@/lib/content/types"

/**
 * Drag, click or use the arrow keys to compare. The control is a native range
 * input, so it is keyboard and screen-reader accessible by default.
 */
export function BeforeAfterSlider({
  pair,
  className,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: {
  pair: BeforeAfter
  className?: string
  sizes?: string
}) {
  const [pos, setPos] = useState(50)
  const id = useId()
  const [beforeLabel, afterLabel] = pair.labels ?? ["Before", "After"]

  /* Portrait phone photos rarely line up for a wipe; show them side by side */
  if (pair.before.height > pair.before.width) {
    return (
      <figure className={cn("mx-auto max-w-3xl", className)}>
        <div className="grid grid-cols-2 gap-3 md:gap-5">
          {[
            { photo: pair.before, label: beforeLabel },
            { photo: pair.after, label: afterLabel },
          ].map(({ photo, label }) => (
            <div
              key={photo.src}
              className="relative aspect-[3/4] overflow-hidden rounded-xs bg-soft"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 768px) 24rem, 50vw"
                className="object-cover"
              />
              <span className="eyebrow absolute bottom-3 left-3 rounded-xs bg-night/80 px-2.5 py-1.5 text-[10px] text-on-night backdrop-blur">
                {label}
              </span>
            </div>
          ))}
        </div>
        {pair.caption ? (
          <figcaption className="mt-3 text-sm text-ink-3 [.on-night_&]:text-on-night-2">
            {pair.caption}
          </figcaption>
        ) : null}
      </figure>
    )
  }

  return (
    <figure className={cn("group", className)}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xs bg-soft select-none">
        <Image
          src={pair.before.src}
          alt={pair.before.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
        >
          <Image
            src={pair.after.src}
            alt={pair.after.alt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
        <span className="eyebrow absolute bottom-4 left-4 rounded-xs bg-night/80 px-2.5 py-1.5 text-[10px] text-on-night backdrop-blur">
          {beforeLabel}
        </span>
        <span className="eyebrow absolute right-4 bottom-4 rounded-xs bg-night/80 px-2.5 py-1.5 text-[10px] text-on-night backdrop-blur">
          {afterLabel}
        </span>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px bg-white/90"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 grid-cols-2 place-items-center rounded-full bg-white text-night shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] transition-transform duration-300 group-active:scale-90">
            <CaretLeft className="size-3.5 justify-self-end" />
            <CaretRight className="size-3.5 justify-self-start" />
          </span>
        </div>
        <label htmlFor={id} className="sr-only">
          Compare {beforeLabel.toLowerCase()} and {afterLabel.toLowerCase()}
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
      {pair.caption ? (
        <figcaption className="mt-3 text-sm text-ink-3 [.on-night_&]:text-on-night-2">
          {pair.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
