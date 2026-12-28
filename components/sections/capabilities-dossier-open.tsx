"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";

import type { DossierAccent, DossierItem } from "@/components/sections/capabilities-archive";
import { useIsId } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

type AccentStyle = {
  bar: string;
  text: string;
  dot: string;
  border: string;
  tabBorder: string;
};

type CapabilitiesDossierOpenProps = {
  items: readonly DossierItem[];
  openItem: DossierItem;
  accentStyles: Record<DossierAccent, AccentStyle>;
  onClose: () => void;
  onSelect: (key: string) => void;
};

function CapabilitiesDossierOpen({
  items,
  openItem,
  accentStyles,
  onClose,
  onSelect,
}: CapabilitiesDossierOpenProps) {
  const isId = useIsId();
  const accent = accentStyles[openItem.accent];
  const displayPillar =
    isId && openItem.pillarLabelId ? openItem.pillarLabelId : openItem.pillarLabel;
  const displayTitle = isId && openItem.titleId ? openItem.titleId : openItem.title;
  const displaySummary = isId && openItem.summaryId ? openItem.summaryId : openItem.summary;
  const displayActivities =
    isId && openItem.activitiesId ? openItem.activitiesId : openItem.activities;

  return (
    <div
      key={openItem.key}
      data-dossier-open={openItem.key}
      className="dossier-unfold-anim border-border-strong bg-panel dossier-fluted relative flex flex-col gap-6 rounded-2xl border p-5 sm:p-8"
    >
      {/* Top accent strip */}
      <span
        aria-hidden="true"
        className={cn("absolute inset-x-0 top-0 h-[3px] rounded-t-2xl", accent.bar)}
      />

      {/* Return bar + quick-switch tabs */}
      <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b pb-5">
        <button
          type="button"
          onClick={onClose}
          data-dossier-close=""
          className="border-border-strong bg-bg hover:border-amber hover:text-amber inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs text-white transition-colors"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          <span>{isId ? "Kembali ke rak dossier" : "Back to archive rack"}</span>
        </button>

        <div
          role="tablist"
          aria-label="Switch dossier"
          className="flex flex-wrap items-center gap-1.5"
        >
          {items.map((item) => {
            const active = item.key === openItem.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelect(item.key)}
                className={cn(
                  "inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                  active
                    ? "border-amber bg-amber text-bg font-medium"
                    : "border-border-strong bg-bg text-muted hover:text-white",
                )}
              >
                {item.tabCode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Open 2-pane interior */}
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Pane: Deliverables & positioning */}
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <p className={cn("font-mono text-xs tracking-wider uppercase", accent.text)}>
              {displayPillar}
            </p>
            <h3 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
              {displayTitle}
            </h3>
            <p className="text-muted text-sm leading-relaxed md:text-base">{displaySummary}</p>
          </div>

          <div className="border-border flex flex-col gap-3 border-t pt-5">
            <p className="text-meta text-green-dim text-xs tracking-wider uppercase">
              {isId ? "Deliverables terverifikasi" : "Verified deliverables"}
            </p>
            <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-white/95">
              {displayActivities.map((activity) => (
                <li key={activity} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className={cn("mt-0.5 shrink-0", accent.text)}>
                    ▸
                  </span>
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Pane: Evidence Vault */}
        <div className="border-border flex min-w-0 flex-col gap-4 border-t pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-meta text-green-dim text-xs tracking-wider uppercase">
              {isId ? "Bukti proyek" : "Evidence vault"} &middot; {openItem.evidence.length}{" "}
              {isId ? "proyek" : openItem.evidence.length === 1 ? "project" : "projects"}
            </p>
            {openItem.filterKey ? (
              <Link
                href={`/projects?capability=${openItem.filterKey}`}
                className="text-amber hover:text-green inline-flex items-center gap-1 font-mono text-xs underline-offset-4 hover:underline"
              >
                <span>{isId ? "Filter proyek" : "Filter archive"}</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            ) : null}
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {openItem.evidence.slice(0, 6).map((p) => {
              const outcomeText = isId && p.topOutcomeId ? p.topOutcomeId : p.topOutcome;
              const roleText = isId && p.roleId ? p.roleId : p.role;
              return (
                <li
                  key={p.slug}
                  className="border-border bg-bg/85 hover:border-border-strong flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <p className="font-display text-sm font-semibold text-white">{p.title}</p>
                    {p.period ? (
                      <p className="text-muted font-mono text-[10px] tabular-nums">{p.period}</p>
                    ) : null}
                    {outcomeText ? (
                      <p className="text-muted mt-1 line-clamp-2 text-xs leading-relaxed">
                        {outcomeText}
                      </p>
                    ) : roleText ? (
                      <p className="text-muted mt-1 text-xs">{roleText}</p>
                    ) : null}
                  </div>
                  <div className="border-border flex flex-wrap items-center gap-3 border-t pt-2.5">
                    <Link
                      href={`/projects/${p.slug}`}
                      prefetch={false}
                      className="text-green hover:text-amber inline-flex items-center gap-1 font-mono text-[11px] underline-offset-4 hover:underline"
                    >
                      <span>{isId ? "Case study" : "Case study"}</span>
                      <ArrowRight aria-hidden="true" className="size-3" />
                    </Link>
                    {p.demoUrl ? (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber inline-flex items-center gap-1 font-mono text-[11px] underline-offset-4 hover:underline"
                      >
                        <span>{isId ? "Live demo" : "Live demo"}</span>
                        <ExternalLink aria-hidden="true" className="size-3" />
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>

          {openItem.evidence.length > 6 && openItem.filterKey ? (
            <Link
              href={`/projects?capability=${openItem.filterKey}`}
              className="text-amber hover:text-green self-start font-mono text-xs underline-offset-4 hover:underline"
            >
              {isId
                ? `+${openItem.evidence.length - 6} proyek terverifikasi lainnya ->`
                : `+${openItem.evidence.length - 6} more verified projects ->`}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export { CapabilitiesDossierOpen };
