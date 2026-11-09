"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import type { ImageAsset } from "@/lib/content/types"

/** Project photo grid with a native <dialog> lightbox (keyboard: arrows, Esc) */
export function Gallery({ photos }: { photos: ImageAsset[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const step = (d: number) =>
    setIndex((i) => (i + d + photos.length) % photos.length)
  const photo = photos[index]

  return (
    <>
      <ul
        data-reveal-stagger
        className="grid grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {photos.map((p, i) => (
          <li
            key={p.src}
            className={cn(
              photos.length >= 3 &&
                i % 5 === 0 &&
                "sm:col-span-2 lg:col-span-2 lg:row-span-2"
            )}
          >
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[4/3] size-full overflow-hidden rounded-xs bg-soft"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <span className="sr-only">Open photo {i + 1} full size</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Project photo"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1)
          if (e.key === "ArrowLeft") step(-1)
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close()
        }}
        data-lenis-prevent
        className="sheet m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-night/92 backdrop:backdrop-blur-sm"
      >
        {photo ? (
          <figure className="relative h-[86svh] w-[min(1400px,94vw)]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="94vw"
              className="object-contain"
            />
            <figcaption className="absolute -bottom-9 left-0 text-sm text-on-night-2">
              {index + 1} / {photos.length} · {photo.alt}
            </figcaption>
          </figure>
        ) : null}
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="fixed top-5 right-5 grid size-12 place-items-center rounded-full bg-on-night/10 text-on-night backdrop-blur hover:bg-on-night/20"
        >
          <X className="size-5" aria-hidden />
          <span className="sr-only">Close</span>
        </button>
        {photos.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              className="fixed top-1/2 left-4 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-on-night/10 text-on-night backdrop-blur hover:bg-on-night/20"
            >
              <CaretLeft className="size-5" aria-hidden />
              <span className="sr-only">Previous photo</span>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="fixed top-1/2 right-4 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-on-night/10 text-on-night backdrop-blur hover:bg-on-night/20"
            >
              <CaretRight className="size-5" aria-hidden />
              <span className="sr-only">Next photo</span>
            </button>
          </>
        ) : null}
      </dialog>
    </>
  )
}
