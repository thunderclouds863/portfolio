import Link from "next/link";

import { BilingualText } from "@/components/i18n/bilingual";
import { capabilityFilters, type FilterValue } from "@/lib/filters";
import { ID_FILTER_LABELS } from "@/lib/i18n/id-content";
import { cn } from "@/lib/utils";

type FilterChipsProps = {
  active: FilterValue;
  /** Number of projects per filter value, plus "all". */
  counts: Record<FilterValue, number>;
};

/**
 * FR-PL-01 chips. Plain links (?capability=…), so they work without JS; the
 * selected one carries aria-current. `data-active-filter` drives the CSS that
 * hides non-matching projects (globals.css). No hooks: also used as the
 * Suspense fallback before the client reads the URL.
 */
function FilterChips({ active, counts }: FilterChipsProps) {
  const chips = [{ value: "all" as const, label: "All" }, ...capabilityFilters];
  const shown = counts[active] ?? 0;

  return (
    <div data-active-filter={active} className="flex flex-col gap-4">
      <nav aria-label="Filter projects by capability">
        <ul className="flex flex-wrap gap-2">
          {chips.map((chip) => {
            const current = chip.value === active;
            return (
              <li key={chip.value}>
                <Link
                  href={chip.value === "all" ? "/projects" : `/projects?capability=${chip.value}`}
                  scroll={false}
                  replace
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "ease-pixel inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-(--dur-fast)",
                    current
                      ? "border-amber bg-amber text-bg shadow-pixel-amber font-medium"
                      : "border-border-strong bg-panel text-muted hover:bg-elevated hover:text-white",
                  )}
                >
                  <span>
                    <BilingualText
                      en={chip.label}
                      id={ID_FILTER_LABELS[chip.value] ?? chip.label}
                    />
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums",
                      current ? "text-bg" : "bg-bg/70 text-muted",
                    )}
                  >
                    {counts[chip.value] ?? 0}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <p role="status" className="text-meta text-muted">
        {shown === 0 ? (
          <BilingualText
            en="No projects in this category yet."
            id="Belum ada proyek dalam kategori ini."
          />
        ) : (
          <BilingualText
            en={`Showing ${shown} of ${counts.all} project${counts.all === 1 ? "" : "s"}.`}
            id={`Menampilkan ${shown} dari ${counts.all} proyek.`}
          />
        )}
      </p>
    </div>
  );
}

export { FilterChips };
