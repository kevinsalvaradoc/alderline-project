import { getImageProps } from "next/image"
import { preload } from "react-dom"

import { cn } from "@/lib/utils"

/**
 * Full-bleed hero photo with a lighter encode on phones. Desktop keeps
 * quality 85 (the ~1600px source photos read soft on large screens at less,
 * client, 2026-11-12); phones get 65, which is invisible under the navy scrim
 * at phone size and cuts the bytes that hold back the first paint.
 * Two media-scoped preloads (ReactDOM.preload, emitted into <head>) let each
 * device fetch only its own encode before the body is parsed.
 */
export function HeroImage({
  src,
  className,
  preload: shouldPreload = true,
}: {
  src: string
  className?: string
  /**
   * Off for backdrops that are rendered but rarely shown, e.g. the 404 view,
   * which Next renders alongside every page as the not-found fallback.
   */
  preload?: boolean
}) {
  const common = { src, alt: "", fill: true, sizes: "100vw" } as const
  const { props: desktop } = getImageProps({ ...common, quality: 85 })
  const {
    props: { srcSet: mobileSrcSet, ...img },
  } = getImageProps({ ...common, quality: 65 })
  // React emits these into <head>; media keeps each device to its own encode
  if (shouldPreload) {
    preload(desktop.src, {
      as: "image",
      media: "(min-width: 1024px)",
      imageSrcSet: desktop.srcSet,
      imageSizes: "100vw",
      fetchPriority: "high",
    })
    preload(img.src, {
      as: "image",
      media: "(max-width: 1023.98px)",
      imageSrcSet: mobileSrcSet,
      imageSizes: "100vw",
      fetchPriority: "high",
    })
  }
  return (
    <>
      <picture>
        <source
          media="(min-width: 1024px)"
          srcSet={desktop.srcSet}
          sizes="100vw"
        />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- getImageProps output; decorative (alt="") */}
        <img
          {...img}
          srcSet={mobileSrcSet}
          loading="eager"
          fetchPriority="high"
          className={cn("object-cover", className)}
        />
      </picture>
    </>
  )
}
