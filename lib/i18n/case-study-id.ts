import "server-only";

import Markdoc, { type Node } from "@markdoc/markdoc";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { extractHeadings, pruneTodoSections, type TocHeading } from "@/lib/markdoc";

const ID_PROJECTS_DIR = path.join(process.cwd(), "content", "i18n", "id", "projects");

function stripFrontmatter(raw: string): string {
  const match = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  return match ? raw.slice(match[0].length) : raw;
}

export type IdCaseStudyBody = {
  node: Node;
  headings: TocHeading[];
};

/**
 * Loads and compiles the Indonesian Markdoc body for a case study slug, if present.
 * Runs strictly on the server so no Markdoc parser is ever shipped to the client.
 */
export async function getIdCaseStudyBody(slug: string): Promise<IdCaseStudyBody | null> {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const filePath = path.join(ID_PROJECTS_DIR, `${slug}.mdoc`);
  try {
    const raw = await readFile(filePath, "utf8");
    const body = stripFrontmatter(raw).trim();
    if (!body) return null;
    const node = pruneTodoSections(Markdoc.parse(body));
    const headings = extractHeadings(node);
    return { node, headings };
  } catch {
    return null;
  }
}
