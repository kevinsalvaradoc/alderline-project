import { cva, type VariantProps } from "class-variance-authority"

export const actionStyles = cva(
  "group/btn relative isolate inline-flex shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-xs font-medium tracking-[0.01em] whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[17px] [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        /** Action blue (brief v2): solid, no effects */
        action: "bg-action text-on-action hover:bg-action-hover",
        /** Hairline on light grounds */
        outline: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-surface",
        /** Hairline on night bands and photos */
        night: "border border-on-night/50 text-on-night hover:border-on-night hover:bg-on-night hover:text-night",
        ink: "bg-ink text-ground hover:opacity-90",
        white: "bg-surface text-ink hover:bg-soft",
        quiet: "text-ink-2 hover:text-ink",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-[15px]",
        lg: "h-14 px-7 text-[15px]",
      },
    },
    defaultVariants: { tone: "action", size: "md" },
  }
)

export type ActionStyleProps = VariantProps<typeof actionStyles>
