# ADR 0004: Bilingual EN / ID Mode

- **Status:** Accepted
- **Date:** 2026-12-28
- **Supersedes:** PRD English-only site copy constraint (default remains English)

## Context

The owner requested a full English / Indonesian (`EN | ID`) language switch across the portfolio, including UI chrome, homepage, interactive CV, work samples, privacy notice, and all 18 full Markdoc case studies.

## Decision

1. **Default & Persistence:** English (`en`) remains the default SSR locale so canonical URLs, SEO metadata, and existing Playwright assertions stay untouched. Selecting `ID` in the top-right `EN | ID` pill persists `"id"` in `localStorage("desi-portfolio-locale")` and updates `<html lang="id" data-locale="id">` before first paint via the root layout init script.
2. **Clean URLs & Zero First-Load JS Bloat:** No `/id/` route duplication. Interactive client component strings live in a lazily imported dictionary (`lib/i18n/id-client.ts`) fetched only when `locale === "id"`, keeping `/` first-load JS under the `315 KB` regression guard.
3. **Full Content Parity:** All 18 Markdoc case studies (`content/i18n/id/projects/<slug>.mdoc`) and all 8 work-sample tables (`content/i18n/id/work-samples.ts`) are rendered server-side through the same Markdoc/diagram pipeline and swapped via `<BilingualSlot>`.
4. **Content Integrity:** All Indonesian translations preserve exact verified dates, metrics, employers, and scope without inventing claims. LinkedIn recommendations remain verbatim in their original wording with a localized attribution note.
