import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// Panel bg, 2px green-dim border; focus amber border + outline; error red border (PRD section 6).
export const controlClasses = [
  "bg-elevated/60 border-border-strong w-full rounded-lg border px-3.5 py-2.5 text-base text-white",
  "transition-colors duration-(--dur-fast) ease-pixel",
  "placeholder:text-muted/70",
  "focus-visible:border-amber focus-visible:bg-panel",
  "aria-invalid:border-red",
  "disabled:cursor-not-allowed disabled:opacity-50",
];

function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(controlClasses, "min-h-11", className)}
      {...props}
    />
  );
}

export { Input };
