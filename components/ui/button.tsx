import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// PRD section 6 components: primary = amber fill, secondary = green outline.
// Only transform transitions; the shadow swaps instantly (transform/opacity-only motion rule).
const buttonVariants = cva(
  [
    "font-mono text-xs font-medium tracking-wider uppercase inline-flex max-w-full shrink-0 items-center justify-center gap-2 rounded-full border text-center whitespace-normal select-none sm:whitespace-nowrap",
    "transition-all duration-(--dur-fast) ease-pixel",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: [
          "border-amber bg-amber text-bg shadow-pixel-amber",
          "hover:-translate-y-0.5 hover:brightness-105",
          "active:translate-y-0",
        ],
        secondary: [
          "border-border-strong bg-panel text-white",
          "hover:border-amber/60 hover:bg-elevated hover:-translate-y-0.5",
          "active:translate-y-0",
        ],
      },
      size: {
        default: "min-h-11 px-6 py-3",
        compact: "min-h-9 px-4 py-2",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (e.g. a link) with button styles. */
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
