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
          Before
        </span>
        <span className="eyebrow absolute right-4 bottom-4 rounded-xs bg-night/80 px-2.5 py-1.5 text-[10px] text-on-night backdrop-blur">
          After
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
          Compare before and after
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
        <figcaption className="mt-3 text-sm text-on-night-2">
          {pair.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
