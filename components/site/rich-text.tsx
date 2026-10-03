import { Fragment } from "react"

import { cn } from "@/lib/utils"

/**
 * Renders text and highlights [client placeholders] so nobody mistakes them
 * for final copy on the preview link.
 */
export function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <mark
            key={i}
            title="Waiting on client input"
            className="rounded-sm bg-pending [box-decoration-break:clone] px-1 py-0.5 text-pending-ink"
          >
            {part.slice(1, -1)}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  )
}

export function Paragraphs({
  items,
  className,
}: {
  items: string[]
  className?: string
}) {
  return (
    <div className={cn("space-y-4", className)}>
      {items.map((p, i) => (
        <p key={i}>
          <Text>{p}</Text>
        </p>
      ))}
    </div>
  )
}
