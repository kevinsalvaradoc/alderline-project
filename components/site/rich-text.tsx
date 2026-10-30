import Link from "next/link"
import { Fragment } from "react"

import { cn } from "@/lib/utils"

const LINK = /^\{([^}]+)\}\((\/[^)]*)\)$/

/**
 * Renders content text. Two inline conventions:
 * - {label}(/path) becomes an internal link, e.g. {Flat Roofing}(/roofing/flat-roofing)
 * - [text] is a client placeholder, highlighted so nobody mistakes it for
 *   final copy on the preview link
 */
export function Text({ children }: { children: string }) {
  const parts = children.split(/(\{[^}]+\}\(\/[^)]*\)|\[[^\]]+\])/g)
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(LINK)
        if (link)
          return (
            <Link
              key={i}
              href={link[2]}
              className="content-link font-medium text-brand-ink underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current"
            >
              {link[1]}
            </Link>
          )
        return part.startsWith("[") && part.endsWith("]") ? (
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
      })}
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
