"use client"

import * as React from "react"

type ViewTransitionProps = {
  children: React.ReactNode
  enter?: string
  exit?: string
  default?: string
}

/**
 * React's <ViewTransition> ships in the React build bundled with Next but is
 * not in @types/react yet. Falls back to plain rendering if it is missing.
 */
const ViewTransition =
  (React as unknown as { ViewTransition?: React.FC<ViewTransitionProps> })
    .ViewTransition ?? (({ children }: ViewTransitionProps) => <>{children}</>)

/** Each navigation cross-fades the page content (see ::view-transition-*(.page)) */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  )
}
