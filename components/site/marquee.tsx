import { cn } from "@/lib/utils"

/**
 * Slow, endless band of words. The list renders twice so the loop is
 * seamless; the copy is hidden from assistive tech. Static under reduced
 * motion (see globals.css). Edge fades are overlays rather than a CSS mask,
 * so the moving track stays a cheap composited layer.
 */
export function Marquee({
  items,
  className,
}: {
  items: string[]
  className?: string
}) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap">
          {t}
          <span aria-hidden className="size-1.5 rounded-full bg-brand-light" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={cn("marquee relative overflow-hidden", className)}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[10%] bg-gradient-to-r from-night to-transparent"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-night to-transparent"
      />
    </div>
  )
}
