import { HologramRingBackdrop } from "@/components/motion/hologram-ring-backdrop";
import type { Metadata } from "next";
import Link from "next/link";

import { Missing } from "@/components/content/missing";
import { DraftBadge } from "@/components/content/val";
import { SubpageBackBar } from "@/components/layout/subpage-nav";
import { Reveal } from "@/components/motion/reveal";
import { TerminalFrame } from "@/components/ui/terminal-frame";
import { WORK_SAMPLE_DIAGRAMS } from "@/components/work-samples/diagrams";
import { getHomeData } from "@/lib/home-data";
import { pageMetadata } from "@/lib/seo";
import type { WorkSampleView } from "@/lib/views";

export const metadata: Metadata = pageMetadata({
  title: "System Analyst work samples",
  description:
    "Analysis artifacts from real projects: user stories, use case scenarios, data models, process diagrams, gap analysis, and test scripts.",
  path: "/work-samples",
});

const STAGE_LABEL: Record<string, string> = {
  understand: "Understand",
  "map-as-is": "Map as-is",
  analyze: "Analyze",
  "design-to-be": "Design to-be",
  build: "Build",
  verify: "Verify",
};

function SampleTable({ table }: { table: WorkSampleView["tables"][number] }) {
  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="text-meta text-green-dim text-xs">{table.caption}</figcaption>
      <div className="border-green-dim overflow-x-auto border">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-bg">
              {table.columns.map((col, i) => (
                <th
                  key={i}
                  scope="col"
                  className="text-meta text-green border-green-dim border-b px-3 py-2 align-bottom text-xs font-normal"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r} className="border-green-dim/40 border-b last:border-b-0">
                {row.cells.map((cell, c) => (
                  <td key={c} className="px-3 py-2 align-top whitespace-pre-line">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function Sample({ sample, projectTitle }: { sample: WorkSampleView; projectTitle: string | null }) {
  const diagram = WORK_SAMPLE_DIAGRAMS[sample.slug];
  return (
    <TerminalFrame
      as="article"
      title={`${sample.slug}.md`}
      id={sample.slug}
      aria-labelledby={`${sample.slug}-title`}
      className="scroll-mt-24"
    >
      <div className="flex flex-col gap-6 p-5 md:p-8">
        <header className="flex flex-col gap-2">
          <div className="border-border/70 bg-panel/35 relative mb-6 overflow-hidden rounded-2xl border">
            <HologramRingBackdrop density="focal" className="h-40 sm:h-48" />
            <div className="pointer-events-none absolute inset-0 flex items-end justify-between p-4">
              <span className="text-meta text-amber font-mono text-[10px] tracking-[0.18em] uppercase">
                Artifact Vortex // Evidence Index
              </span>
              <span className="text-muted hidden font-mono text-[11px] sm:inline">
                Layered depth focal point
              </span>
            </div>
          </div>
          <p className="text-meta text-amber text-xs">
            {`STAGE: ${STAGE_LABEL[sample.stage] ?? sample.stage} · ${sample.artifactType}<span data-sample-reasoning="" className="text-muted ml-2 font-mono text-[10px]">· stage evidence</span>`}
          </p>
          <h2 id={`${sample.slug}-title`} className="text-display-2 text-green">
            {sample.title}
          </h2>
          {sample.project && projectTitle ? (
            <p className="text-meta text-xs">
              <span className="text-green-dim">from: </span>
              <Link
                href={`/projects/${sample.project}`}
                className="text-green hover:text-amber underline underline-offset-4"
              >
                {projectTitle}
              </Link>
            </p>
          ) : null}
          <DraftBadge show={sample.isDraft} className="self-start" />
        </header>

        <dl className="grid gap-4 md:grid-cols-3">
          {(
            [
              ["What this is", sample.what],
              ["Why it was made", sample.why],
              ["Decision it produced", sample.decision],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="text-meta text-green-dim text-xs">{label}</dt>
              <dd className="text-sm leading-relaxed">{value}</dd>
            </div>
          ))}
        </dl>

        {diagram ? (
          <>
            <div className="flex flex-col gap-6">{diagram()}</div>
            {sample.tables.length > 0 ? (
              <details className="group flex flex-col gap-4">
                <summary className="border-green/60 bg-green/10 text-meta text-green hover:border-amber hover:bg-amber/15 hover:text-amber group-open:border-amber group-open:bg-amber/15 group-open:text-amber inline-flex cursor-pointer list-none items-center gap-2.5 self-start border px-3.5 py-2 text-xs select-none [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="relative flex size-2 shrink-0">
                    <span className="bg-amber absolute inline-flex h-full w-full animate-ping opacity-75 group-open:hidden motion-reduce:animate-none" />
                    <span className="bg-amber relative inline-flex size-2" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-150 group-open:rotate-90"
                  >
                    ▸
                  </span>
                  <span className="font-semibold group-open:hidden">
                    [ View source table · click to expand ]
                  </span>
                  <span className="hidden font-semibold group-open:inline">
                    [ Hide source table ]
                  </span>
                  <span className="border-green-dim/60 bg-bg/70 text-muted border px-1.5 py-0.5 text-[10px]">
                    {sample.tables.length} {sample.tables.length === 1 ? "table" : "tables"}
                  </span>
                </summary>
                <div className="mt-4 flex flex-col gap-6">
                  {sample.tables.map((table, i) => (
                    <SampleTable key={i} table={table} />
                  ))}
                </div>
              </details>
            ) : null}
          </>
        ) : (
          sample.tables.map((table, i) => <SampleTable key={i} table={table} />)
        )}

        {sample.caveat ? (
          <p className="border-yellow text-muted border-l-4 pl-3 text-sm">
            <span className="text-yellow">Note: </span>
            {sample.caveat}
          </p>
        ) : null}
      </div>
    </TerminalFrame>
  );
}

// System Analyst work samples: real artifacts from projects (owner request),
// each with what / why / the decision it produced. Content: content/work-samples.
export default async function WorkSamplesPage() {
  const { workSamples, projects } = await getHomeData();
  const titleBySlug = new Map(projects.map((p) => [p.slug, p.title]));

  return (
    <div className="mx-auto flex max-w-[1160px] flex-col gap-10 px-5 pt-24 pb-28 md:px-8 md:pt-28">
      <SubpageBackBar
        backHref="/#approach"
        backLabel="Back to approach"
        showHome
        parentHref="/#approach"
        parentLabel="Approach"
        current="Work samples"
      />
      <header className="flex flex-col gap-4">
        <p className="text-meta text-green-dim text-xs">
          <span className="text-amber">&gt;</span> ls ./work-samples
        </p>
        <h1 className="font-display text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl">
          Work samples
        </h1>
        <p className="text-muted max-w-[62ch] text-base leading-relaxed md:text-lg">
          The artifacts behind the projects: how requirements, process maps, data models, and tests
          turned into decisions. Sensitive details are masked.
        </p>
        <p className="text-meta text-sm">
          <a
            href="/files/desi-armanda-sari-erp-qa-portfolio-brief.pdf"
            download
            className="text-amber hover:text-green underline underline-offset-4"
          >
            [ download ERP &amp; QA portfolio brief (PDF, 4 pages) ]
          </a>
        </p>
        {workSamples.length > 0 ? (
          <nav aria-label="Work samples">
            <ul className="text-meta flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {workSamples.map((w) => (
                <li key={w.slug}>
                  <a
                    href={`#${w.slug}`}
                    className="text-green hover:text-amber underline underline-offset-4"
                  >
                    {w.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      {workSamples.length === 0 ? (
        <Missing what="published work samples (content/work-samples)" />
      ) : (
        <Reveal as="div" stagger className="flex flex-col gap-10">
          {workSamples.map((sample) => (
            <Sample
              key={sample.slug}
              sample={sample}
              projectTitle={sample.project ? (titleBySlug.get(sample.project) ?? null) : null}
            />
          ))}
        </Reveal>
      )}
    </div>
  );
}
