import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// "■ OPEN TO OPPORTUNITIES & COLLABORATION" — yellow text, blinking square (static under reduced motion).
function StatusChip({ className, children, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="status-chip"
      className={cn(
        "border-border-strong bg-panel text-white inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-xs tracking-wide",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="bg-green size-2 shrink-0 rounded-full" />
      {children}
    </p>
  );
}

export { StatusChip };
