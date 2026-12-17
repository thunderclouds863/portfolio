import type { ComponentProps, ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

type TerminalFrameProps = {
  /** File-style title shown in the decorative bar, e.g. "about.txt". */
  title: string;
  /** Element to render as. Defaults to div. */
  as?: ElementType;
  /** 4px border for primary frames (PRD section 6). */
  thick?: boolean;
  children: ReactNode;
} & Omit<ComponentProps<"div">, "title" | "children">;

// Terminal frame: calm elevated panel with subtle title bar (ADR 0003).
function TerminalFrame({
  title,
  as: Comp = "div",
  thick = false,
  className,
  children,
  ...props
}: TerminalFrameProps) {
  return (
    <Comp
      data-slot="terminal-frame"
      className={cn(
        "bg-panel border-border shadow-pixel overflow-hidden rounded-2xl border",
        thick && "border-border-strong",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="text-meta border-border bg-elevated/50 text-muted flex items-center justify-between gap-2 overflow-hidden border-b px-4 py-2.5 text-xs whitespace-nowrap select-none"
      >
        <span className="min-w-0 truncate">{title}</span>
        <span className="flex shrink-0 items-center gap-1.5 opacity-45">
          <span className="bg-muted size-2 rounded-full" />
          <span className="bg-muted size-2 rounded-full" />
          <span className="bg-muted size-2 rounded-full" />
        </span>
      </div>
      <div className="p-5 md:p-7">{children}</div>
    </Comp>
  );
}

export { TerminalFrame };
