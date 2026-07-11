import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-xs font-semibold w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] transition-[color,box-shadow] overflow-hidden tracking-wide uppercase",
  {
    variants: {
      variant: {
        /* Default — primary green pill */
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        /* Secondary — accent green */
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        /* Destructive */
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20",

        /* Neutral outline */
        outline:
          "text-foreground border-border [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        /* ── Invoice status chips ───────────────────── */
        paid: "border-transparent [background-color:var(--status-paid-bg)] [color:var(--status-paid-text)]",
        overdue: "border-transparent [background-color:var(--status-overdue-bg)] [color:var(--status-overdue-text)]",
        draft: "border-transparent [background-color:var(--status-draft-bg)] [color:var(--status-draft-text)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
