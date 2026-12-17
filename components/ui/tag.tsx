import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// [ TAG ] — JetBrains Mono 12px, green-dim border (PRD section 6).
function Tag({ className, children, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="tag"
      className={cn(
        "border-border bg-elevated text-muted inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none tracking-wide",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Tag };
