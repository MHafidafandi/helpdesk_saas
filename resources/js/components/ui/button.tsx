import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded text-sm font-semibold transition-all duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 aria-invalid:border-destructive",

  {
    variants: {
      variant: {
        /* Primary — Forest Green background, white text */
        default:
          "bg-primary text-primary-foreground hover:bg-primary/85 active:scale-[0.98]",
        /* Secondary — white background, Forest Green border + text */
        secondary:
          "bg-background text-primary border border-primary hover:bg-primary/5 active:scale-[0.98]",
        /* Ghost / Tertiary — no bg until hover */
        ghost:
          "text-foreground hover:bg-accent hover:text-accent-foreground active:scale-[0.98]",
        /* Destructive */
        destructive:
          "bg-destructive text-white hover:bg-destructive/85 focus-visible:ring-destructive/20 active:scale-[0.98]",

        /* Outline — neutral border */
        outline:
          "border border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
        /* Link */
        link: "text-primary underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 px-3 text-xs has-[>svg]:px-2.5",
        lg: "h-10 px-6 text-base has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
