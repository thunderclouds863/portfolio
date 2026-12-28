import { HologramRingBackdrop } from "@/components/motion/hologram-ring-backdrop";
import type { Metadata } from "next";
import Link from "next/link";

import { Missing } from "@/components/content/missing";
import { DraftBadge } from "@/components/content/val";
import { BilingualSlot, BilingualText } from "@/components/i18n/bilingual";
import { SubpageBackBar } from "@/components/layout/subpage-nav";
import { Reveal } from "@/components/motion/reveal";
import { TerminalFrame } from "@/components/ui/terminal-frame";
import { WORK_SAMPLE_DIAGRAMS } from "@/components/work-samples/diagrams";
import { getHomeData } from "@/lib/home-data";
import { ID_WORK_SAMPLES } from "@/lib/i18n/id-work-samples";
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

const STAGE_LABEL_ID: Record<string, string> = {
  understand: "Pahami",
  "map-as-is": "Petakan As-Is",
  analyze: "Analisis",
  "design-to-be": "Desain To-Be",
  build: "Bangun",
  verify: "Verifikasi",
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
  const idSample = ID_WORK_SAMPLES[sample.slug];
  return (
    <TerminalFrame
      as="article"
      title={`${sample.slug}.md`}
      id={sample.slug}
      aria-labelledby={`${sample.slug}-title`}
      className="scroll-mt-24"
    >
      <div className="relative flex flex-col gap-6 overflow-hidden p-5 md:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[320px] [mask-image:radial-gradient(ellipse_48%_48%_at_50%_50%,#000_20%,transparent_100%)] opacity-65 sm:h-[420px]"
        >
          <HologramRingBackdrop density="focal" className="h-full w-full" />
        </div>
        <header className="relative z-10 flex flex-col gap-2">
          <p className="text-meta text-amber relative z-10 text-xs">
            <BilingualText
              en={`STAGE: ${STAGE_LABEL[sample.stage] ?? sample.stage} · ${sample.artifactType}`}
              id={`TAHAP: ${STAGE_LABEL_ID[sample.stage] ?? sample.stage} · ${idSample?.artifactType ?? sample.artifactType}`}
            />
          </p>
          <h2 id={`${sample.slug}-title`} className="text-display-2 text-green relative z-10">
            <BilingualText en={sample.title} id={idSample?.title ?? sample.title} />
          </h2>
          {sample.project && projectTitle ? (
            <p className="text-meta relative z-10 text-xs">
              <span className="text-green-dim">
                <BilingualText en="from: " id="dari: " />
              </span>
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
              ["What this is", "Apa dokumen ini", sample.what, idSample?.what ?? sample.what],
              ["Why it was made", "Mengapa dibuat", sample.why, idSample?.why ?? sample.why],
              [
                "Decision it produced",
                "Keputusan yang dihasilkan",
                sample.decision,
                idSample?.decision ?? sample.decision,
              ],
            ] as const
          ).map(([labelEn, labelId, valueEn, valueId]) => (
            <div key={labelEn} className="flex flex-col gap-1">
              <dt className="text-meta text-green-dim text-xs">
                <BilingualText en={labelEn} id={labelId} />
              </dt>
              <dd className="text-sm leading-relaxed">
                <BilingualText en={valueEn} id={valueId} />
              </dd>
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
                    <BilingualText
                      en="[ View source table · click to expand ]"
                      id="[ Lihat tabel sumber · klik untuk buka ]"
                    />
                  </span>
                  <span className="hidden font-semibold group-open:inline">
                    <BilingualText en="[ Hide source table ]" id="[ Sembunyikan tabel sumber ]" />
                  </span>
                  <span className="border-green-dim/60 bg-bg/70 text-muted border px-1.5 py-0.5 text-[10px]">
                    {sample.tables.length}{" "}
                    <BilingualText
                      en={sample.tables.length === 1 ? "table" : "tables"}
                      id="tabel"
                    />
                  </span>
                </summary>
                <div className="mt-4 flex flex-col gap-6">
                  <BilingualSlot
                    en={sample.tables.map((table, i) => (
                      <SampleTable key={i} table={table} />
                    ))}
                    id={(idSample?.tables ?? sample.tables).map((table, i) => (
                      <SampleTable key={i} table={table} />
                    ))}
                  />
                </div>
              </details>
            ) : null}
          </>
        ) : (
          <BilingualSlot
            en={sample.tables.map((table, i) => (
              <SampleTable key={i} table={table} />
            ))}
            id={(idSample?.tables ?? sample.tables).map((table, i) => (
              <SampleTable key={i} table={table} />
            ))}
          />
        )}

        {sample.caveat ? (
          <p className="border-yellow text-muted border-l-4 pl-3 text-sm">
            <span className="text-yellow">
              <BilingualText en="Note: " id="Catatan: " />
            </span>
            <BilingualText en={sample.caveat} id={idSample?.caveat || sample.caveat} />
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
        backLabelId="Kembali ke cara kerja"
        showHome
        parentHref="/#approach"
        parentLabel="Approach"
        parentLabelId="Cara Kerja"
        current="Work samples"
        currentId="Work samples"
      />
      <header className="flex flex-col gap-4">
        <p className="text-meta text-green-dim text-xs">
          <span className="text-amber">&gt;</span> ls ./work-samples
        </p>
        <h1 className="font-display text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl">
          <BilingualText en="Work samples" id="Work samples" />
        </h1>
        <p className="text-muted max-w-[62ch] text-base leading-relaxed md:text-lg">
          <BilingualText
            en="The artifacts behind the projects: how requirements, process maps, data models, and tests turned into decisions. Sensitive details are masked."
            id="Artifak di balik proyek-proyek saya: bagaimana requirement, process map, data model, dan skrip testing berubah jadi keputusan nyata. Detail sensitif sudah disamarkan."
          />
        </p>
        <p className="text-meta text-sm">
          <a
            href="/files/desi-armanda-sari-erp-qa-portfolio-brief.pdf"
            download
            className="text-amber hover:text-green underline underline-offset-4"
          >
            <BilingualText
              en="[ download ERP & QA portfolio brief (PDF, 4 pages) ]"
              id="[ download ERP & QA portfolio brief (PDF, 4 halaman) ]"
            />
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
                    <BilingualText en={w.title} id={ID_WORK_SAMPLES[w.slug]?.title ?? w.title} />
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
