export { cn } from "cn"

/**
 * Display headings: keep a one-letter word ("A", "I") on the same line as the
 * word after it, so a heading never ends a line on a stranded "A"
 * ("A Local Team. A / Clear Approach.").
 */
export const keepShortWords = (text: string) =>
  text.replace(/(^|\s)([AaI]) (?=\S)/g, "$1$2 ")
