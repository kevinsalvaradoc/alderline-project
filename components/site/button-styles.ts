import { cva, type VariantProps } from "class-variance-authority"

export const actionStyles = cva(
  "group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-out-expo)] select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[18px] [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        blue: "bg-blue text-white shadow-[0_1px_2px_rgba(11,77,184,0.25)] hover:bg-blue-deep",
        ink: "bg-ink text-ground hover:opacity-90",
        outline:
          "border border-line-strong bg-surface text-ink hover:border-ink-3 hover:bg-soft",
        soft: "bg-soft text-ink hover:bg-line",
        panel:
          "border border-panel-line bg-panel-2 text-on-panel hover:border-on-panel-2",
        white: "bg-surface text-ink hover:bg-soft",
        quiet: "text-ink-2 hover:text-ink",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-5 text-[15px]",
        lg: "h-[52px] px-6 text-base",
      },
    },
    defaultVariants: { tone: "ink", size: "md" },
  }
)

export type ActionStyleProps = VariantProps<typeof actionStyles>
