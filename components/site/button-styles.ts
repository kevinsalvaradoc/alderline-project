import { cva, type VariantProps } from "class-variance-authority"

export const actionStyles = cva(
  "group/btn relative isolate inline-flex shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-xs font-medium tracking-[0.01em] whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[17px] [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        /** Logo blue: the one action color */
        // Shine sweeps across on hover
        action:
          "bg-action text-on-action shadow-[0_10px_30px_-14px_rgba(11,87,208,0.65)] hover:bg-action-hover after:absolute after:inset-y-0 after:-left-1/2 after:-z-10 after:w-1/3 after:-translate-x-full after:skew-x-[-20deg] after:bg-white/25 after:transition-transform after:duration-[900ms] after:ease-[var(--ease-out-expo)] hover:after:translate-x-[520%]",
        /** Hairline on light grounds */
        // Fill rises from the bottom on hover
        outline:
          "border border-ink/25 text-ink before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-ink before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:border-ink hover:text-ground hover:before:scale-y-100",
        /** Hairline on night bands and photos */
        night:
          "border border-on-night/40 text-on-night before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-on-night before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:border-on-night hover:text-night hover:before:scale-y-100",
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
