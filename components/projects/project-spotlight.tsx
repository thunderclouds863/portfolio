"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { MonolithStage, type MonolithNode } from "@/components/projects/monolith-stage";
import { ProjectDetailsDrawer } from "@/components/projects/project-details-drawer";
import { capabilityLabel, projectTypeLabel } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { ProjectView } from "@/lib/views";

type SpotlightMeta = {
  indexLabel: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  metrics: readonly [{ value: string; label: string }, { value: string; label: string }];
  pipeline: readonly MonolithNode[];
};

// Strictly verified metrics and real engineering stages from content/projects/*/index.mdoc.
const SPOTLIGHT_META: Record<string, SpotlightMeta> = {
  "keystone-erp": {
    indexLabel: "01",
    shortTitle: "Keystone ERP",
    eyebrow: "001 — Enterprise ERP",
    headline: "Modular single-tenant B2B ERP built from 15 formal specs to a 24/7 live sandbox.",
    metrics: [
      { value: "312", label: "Automated Pest Tests" },
      { value: "15.6ms", label: "5,002-Invoice P&L Query" },
    ],
    pipeline: [
      {
        id: "specs",
        step: "01",
        label: "BRD & Process Discovery",
        sub: "5 B2B industries scored",
        artifact: "15 formal specifications (BRD, PRD, FSD) + 26 Business Rules (BR-01 to BR-26).",
        visual: "discovery",
        summary:
          "Scored 5 candidate B2B industries (15–100 staff) across pain intensity, market gap, budget, access, module reuse, and stability before writing code.",
        bars: [
          {
            label: "B2B Distribution & Wholesale (Selected Core)",
            value: "4.35 / 5",
            pct: 87,
            accent: true,
          },
          { label: "Contractors & Project Services (Next Track)", value: "3.90 / 5", pct: 78 },
          { label: "Core Module Reuse Score (Inventory/Sales/AR)", value: "5.00 / 5", pct: 100 },
        ],
        blueprint: [
          {
            id: "k-ind",
            label: "5-Industry Matrix",
            value: "4.35 / 5 top",
            detail:
              "B2B Distribution & Wholesale scored highest with 5/5 reuse across inventory, purchasing, sales, and receivables.",
          },
          {
            id: "k-docs",
            label: "15 Formal Specs",
            value: "BRD · PRD · FSD",
            detail:
              "Authored full specification pack covering BRD, PRD, FSD, UML 2.5, 3NF ERD, API Spec, and Security.",
          },
          {
            id: "k-br",
            label: "26 Business Rules",
            value: "BR-01 → BR-26",
            detail:
              "19 core operational rules plus 7 Finance Lite rules, backed by 4-path Gherkin acceptance scenarios.",
          },
        ],
        highlights: [
          "Targeted growing B2B teams (15–100 staff) stuck between disconnected spreadsheets and rigid corporate ERPs.",
          "Formalized Dual Credit Brake (BR-03): orders exceeding credit limit or >30-day overdue route to PENDING_APPROVAL.",
          "Defined 4-path Gherkin acceptance criteria: Positive, Negative, Edge/Concurrency, and Security/RBAC.",
        ],
        deliverables: ["BRD", "PRD", "FSD", "BR-01..BR-26", "4-Path Gherkin"],
        evidence: "100% Requirements Traceability Matrix coverage (BR-01 to BR-19).",
      },
      {
        id: "erd",
        step: "02",
        label: "UML 2.5 & 3NF ERD",
        sub: "Order-to-Cash & RBAC",
        artifact: "Swimlane Activity, Concurrent Posting Sequence, 3NF ERD & 5-role RBAC matrix.",
        visual: "schema",
        summary:
          "Modeled the complete Order-to-Cash lifecycle with segregation of duties, batch/expiry integrity, and server-driven action permissions.",
        blueprint: [
          {
            id: "k-sales",
            label: "SALES_ADMIN",
            value: "No COGS access",
            detail:
              "Creates Sales Orders; zero COGS/cost visibility in both UI and JSON payloads (BR-12).",
          },
          {
            id: "k-credit",
            label: "BR-03 Credit Brake",
            value: ">30d / limit",
            detail:
              "Automatically routes risky orders to PENDING_APPROVAL before warehouse fulfillment.",
          },
          {
            id: "k-owner",
            label: "OWNER Approval",
            value: "SoD enforced",
            detail:
              "Approvers can never approve documents they created or submitted (Segregation of Duties).",
          },
          {
            id: "k-wh",
            label: "WAREHOUSE_ADMIN",
            value: "1 DO = 1 WH",
            detail:
              "Strict non-negative stock and hard block on expired batches during Delivery Order posting (BR-05..08).",
          },
          {
            id: "k-fin",
            label: "FINANCE_AR",
            value: "PAY → INV → DO",
            detail:
              "Handles invoicing and payment allocation with an ordered void chain to prevent orphaned ledgers.",
          },
        ],
        highlights: [
          "Designed 5-role RBAC: OWNER, SALES_ADMIN, WAREHOUSE_ADMIN, FINANCE_AR, and SYSTEM_ADMIN.",
          "Enforced single-warehouse Delivery Orders and hard blocks on expired stock batches.",
          "Server-driven action contract: backend computes allowed_actions per document instead of frontend role guessing.",
        ],
        deliverables: ["UML 2.5 Activity", "Sequence Diagram", "3NF ERD", "5-Role RBAC Matrix"],
        evidence: "Verified inside Keystone ERP Activity & RBAC specifications.",
      },
      {
        id: "core",
        step: "03",
        label: "Laravel 13 + React Core",
        sub: "PostgreSQL 18 · Single-tenant",
        artifact:
          "Dual-Mode Finance (Operational P&L + Accurate Online export) with integer Rupiah ledger.",
        visual: "build",
        summary:
          "Built one modular single-tenant codebase deployed per client (isolated instance and database) with customizable SOPs and dual-mode finance.",
        blueprint: [
          {
            id: "k-ui",
            label: "React 19 + TypeScript UI",
            value: "390px+ responsive",
            detail:
              "Executive Owner Dashboard (9 KPIs), receivables aging, stock alerts, and 1-click approval queue.",
          },
          {
            id: "k-api",
            label: "Laravel 13 / PHP 8.5 Core",
            value: "Policies & Actions",
            detail:
              "Computes allowed_actions server-side and generates automated PDFs (DO, Invoice, Billing, BAST).",
          },
          {
            id: "k-db",
            label: "PostgreSQL 18 Ledger",
            value: "Integer Rupiah",
            detail:
              "Isolated per-client single-tenant database with Moving Average COGS and 15.6 ms P&L aggregation.",
          },
          {
            id: "k-acc",
            label: "Dual-Mode Finance Export",
            value: "116-col & 14-col",
            detail:
              "Track 1 Operational Finance Lite P&L plus Track 2 Accurate Online Excel export with BR-18 audit tracking.",
          },
        ],
        highlights: [
          "Single-tenant isolation lets each client tailor SOPs and PDFs without risking cross-tenant leaks.",
          "Dual-mode finance outputs both real-time Operational P&L and raw Accurate Online imports.",
          "Automated PDF generation covers Delivery Orders, Invoices, Billing Letters, BAST, and Project Milestones.",
        ],
        deliverables: ["Laravel 13 API", "React 19 SPA", "PostgreSQL 18", "Accurate Export"],
        evidence: "0 failed raw Accurate Online imports (116-col Invoice & 14-col Receipt).",
      },
      {
        id: "qa",
        step: "04",
        label: "Multi-Layer QA Suite",
        sub: "11,049 assertions · PHPStan L6",
        artifact:
          "312 Pest tests, 0 reconciliation diffs (R-1 to R-7), 3 parallel concurrency tests.",
        visual: "qa",
        summary:
          "Verified correctness against a real PostgreSQL 18 12-month dataset of 5,002 invoices, 4,828 payments, and 10,399 stock movements.",
        blueprint: [
          {
            id: "k-pest",
            label: "Pest 4 Automated Suite (PostgreSQL 18)",
            value: "312 pass · 11,049 asserts",
            detail:
              "Covers feature, policy, RBAC, and business rules with 100% RTM coverage for BR-01 to BR-19.",
          },
          {
            id: "k-stan",
            label: "PHPStan Level 6 Static Analysis",
            value: "0 errors",
            detail:
              "Strict static typing across Laravel services, policies, and ledger action classes.",
          },
          {
            id: "k-recon",
            label: "R-1 to R-7 Ledger Reconciliation",
            value: "0 diffs (5,002 inv)",
            detail:
              "Reconciled 5,002 invoices, 4,828 payments, and 10,399 stock movements with zero discrepancies.",
          },
          {
            id: "k-conc",
            label: "Parallel proc_open Concurrency",
            value: "3 / 3 PASS",
            detail: "Real parallel posting tests passed with zero negative stock or cash balances.",
          },
          {
            id: "k-perf",
            label: "Production p95 API & P&L Query",
            value: "92–210 ms · 15.6 ms P&L",
            detail: "5,002-invoice Operational P&L query completes in 15.6 ms on PostgreSQL 18.",
          },
        ],
        highlights: [
          "Ran against real PostgreSQL 18 rather than in-memory SQLite mocks.",
          "Validated Accurate Online direct server import test Q-A11 with 0 failed rows.",
        ],
        deliverables: ["QA_REPORT.md", "312 Pest Tests", "R-1..R-7 Recon", "PHPStan L6"],
        evidence: "v1.1-B verification run against PostgreSQL 18 (6 Dec 2026).",
      },
      {
        id: "sandbox",
        step: "05",
        label: "Live Production Sandbox",
        sub: "Cloudflare + Render + Neon",
        artifact: "8/8 live production scenarios passing with automated Demo Reset in 67s.",
        visual: "deploy",
        summary:
          "Deployed as a 24/7 multi-role public sandbox and showroom running stably on constrained cloud resources.",
        blueprint: [
          {
            id: "k-cf",
            label: "Cloudflare Edge",
            value: "DNS · TLS · Proxy",
            detail:
              "Serves erp.keystonetech.my.id (showroom) and demo.keystonetech.my.id (24/7 multi-role sandbox).",
          },
          {
            id: "k-render",
            label: "Render Singapore",
            value: "512 MB · 0.1 CPU",
            detail:
              "Containerized Laravel + Caddy/Nginx runtime handling live traffic without OOM.",
          },
          {
            id: "k-neon",
            label: "Neon PostgreSQL 18 SG",
            value: "DB_SSLMODE=require",
            detail: "Managed PostgreSQL 18 with enforced SSL and seeded 12-month demo dataset.",
          },
          {
            id: "k-reset",
            label: "Automated Demo Reset",
            value: "67 s · 0 OOM",
            detail: "Resets the live sandbox cleanly back to its baseline dataset in 67 seconds.",
          },
        ],
        highlights: [
          "8/8 live production scenarios verified end-to-end on the deployed URLs.",
          "Includes interactive module picker on erp.keystonetech.my.id.",
        ],
        deliverables: ["Docker + Caddy", "Live Sandbox", "67s Demo Reset", "Showroom"],
        evidence: "Verified on live production URLs (7 Dec 2026).",
      },
    ],
  },
  "inventory-system-django": {
    indexLabel: "02",
    shortTitle: "Inventory System",
    eyebrow: "002 — Published Research & Perf Lab",
    headline: "Centralized 3-branch RAD inventory system tuned to cut average latency by 97.3%.",
    metrics: [
      { value: "-97.3%", label: "Avg Latency Reduction" },
      { value: "+470%", label: "Throughput Gain (TPS)" },
    ],
    pipeline: [
      {
        id: "pieces",
        step: "01",
        label: "PIECES Gap Analysis",
        sub: "3 production branches",
        artifact: "Mapped manual stock tracking across raw material, WIP, and finished goods.",
        visual: "discovery",
        summary:
          "Diagnosed PT Tarindo Juwana's As-Is factory floor (brass & PVC AMICO faucets) where 3 warehouse stages relied on separate spreadsheets and paper slips.",
        blueprint: [
          {
            id: "i-raw",
            label: "Raw Material",
            value: "Handoff 1 broken",
            detail:
              "Brass rods, PVC resin, O-rings. Manual tallies delayed purchasing alerts, causing reactive rush orders.",
          },
          {
            id: "i-wip",
            label: "Work-in-Progress",
            value: "Handoff 2 broken",
            detail:
              "Castings & semi-assembled bodies. Physical movement outpaced spreadsheet updates, causing book-stock drift.",
          },
          {
            id: "i-fg",
            label: "Finished Goods",
            value: "Handoff 3 broken",
            detail:
              "Boxed faucets. Suppliers and buyers lacked self-service status visibility, causing phone/WhatsApp follow-ups.",
          },
        ],
        highlights: [
          "Evaluated Waterfall vs. RAD and chose Rapid Application Development to fit a 2-month internship with early staff feedback.",
          "Authored BRD-TARINDO-INV-01 covering PIECES diagnosis, RACI, and 10 numbered Business Requirements (BR-01 to BR-10).",
        ],
        deliverables: ["BRD-TARINDO-INV-01", "PIECES Matrix", "BR-01..BR-10", "RACI"],
        evidence: "PT Tarindo Juwana internship (Jan–Feb 2024).",
      },
      {
        id: "uml",
        step: "02",
        label: "UML 2.5 & 9 Modules",
        sub: "4 actors · 38 endpoints",
        artifact: "9 use cases covering Purchasing, Warehouse, Administration, and Sales.",
        visual: "schema",
        summary:
          "Translated the 4 operational actors into 9 modules and 38 endpoints while documenting explicit trade-offs for the 2-month prototype.",
        blueprint: [
          {
            id: "i-pur",
            label: "Purchasing",
            value: "Actor 01",
            detail: "Manages supplier onboarding and incoming raw material orders.",
          },
          {
            id: "i-wh",
            label: "Warehouse",
            value: "Actor 02",
            detail: "Tracks stock movements across Raw Material, WIP, and Finished Goods.",
          },
          {
            id: "i-adm",
            label: "Administration",
            value: "Actor 03",
            detail:
              "Approves self-registered partners (is_active = False gate) and oversees reporting.",
          },
          {
            id: "i-sls",
            label: "Sales & Marketing",
            value: "Actor 04",
            detail: "Monitors buyer orders and delivery courier assignments.",
          },
          {
            id: "i-mod",
            label: "9 Modules · 38 Endpoints",
            value: "3 login roles",
            detail:
              "Prototype consolidates internal staff under is_admin alongside external is_supplier and is_buyer accounts.",
          },
        ],
        highlights: [
          "Partner onboarding gate: self-registration sets is_active = False until Admin approves.",
          "Atomic partner creation avoids orphaned User records when validation fails.",
          "POST-only delete endpoints (GET returns HTTP 405 Method Not Allowed).",
        ],
        deliverables: ["9 Use Cases", "38 Endpoints", "Trade-Off Matrix", "Role Mapping"],
        evidence: "Documented in case study & /work-samples.",
      },
      {
        id: "rad",
        step: "03",
        label: "Django RAD Prototype",
        sub: "Python · SQLite · Docker",
        artifact:
          "Centralized web system published in E-Journal Universitas Diponegoro (Jun 2025).",
        visual: "build",
        summary:
          "Delivered a centralized Django web application connecting all 3 branches, verified via black-box testing and published in Diponegoro University's E-Journal.",
        blueprint: [
          {
            id: "i-fe",
            label: "Django Templates + HTML/CSS/JS",
            value: "Role-scoped views",
            detail: "Separate login flows for Admin, Supplier, and Buyer accounts.",
          },
          {
            id: "i-be",
            label: "Django Views & Atomic Forms",
            value: "POST-only deletes",
            detail:
              "Prevents accidental GET-prefetch deletion and keeps User/Partner creation atomic.",
          },
          {
            id: "i-db",
            label: "SQLite Relational Store",
            value: "Season & Drop tags",
            detail: "Tracks orders, stock items, and warehouse/batch drops across 3 branches.",
          },
          {
            id: "i-pub",
            label: "E-Journal Undip Publication",
            value: "Jun 2025",
            detail: "Published in Industrial Engineering Online Journal, Diponegoro University.",
          },
        ],
        highlights: [
          "16/16 black-box testing scenarios passed during Phase 1 internship verification.",
          "Containerized with Docker Gunicorn and GitHub Actions CI/CD in the 2026 rebuild.",
        ],
        deliverables: ["Django Prototype", "16/16 Black-Box", "E-Journal Paper", "Docker Stack"],
        evidence: "E-Journal Universitas Diponegoro (Jun 2025).",
      },
      {
        id: "perf",
        step: "04",
        label: "Load & Query Tuning",
        sub: "15 VUs · 1,508 orders",
        artifact: "Dropped /SI/order-list/ from 4,353 ms to 119.7 ms (4.4 → 25.1 TPS, 0% errors).",
        visual: "qa",
        summary:
          "Extended the prototype in 2026 with a multi-role authenticated load-testing lab (15 VUs, CSRF correlation, CSV parameterization) over 1,508 orders.",
        bars: [
          {
            label: "Baseline /SI/order-list/ avg latency (1.38 MB HTML)",
            value: "4,353 ms",
            pct: 100,
          },
          {
            label: "Tuned /SI/order-list/ avg latency (-97.3%)",
            value: "119.7 ms",
            pct: 4,
            accent: true,
          },
        ],
        blueprint: [
          {
            id: "i-lat",
            label: "Avg Latency (/SI/order-list/)",
            value: "4,353 → 119.7 ms",
            detail:
              "Eliminated duplicate and unbounded queries (baseline p95 was 9.68s with 1.38 MB payloads).",
          },
          {
            id: "i-tps",
            label: "Throughput under 15 VUs",
            value: "4.4 → 25.1 TPS",
            detail:
              "+470% throughput gain with authenticated CSRF correlation and CSV parameterization.",
          },
          {
            id: "i-err",
            label: "Error Rate",
            value: "0.00%",
            detail: "Zero failed requests across the tuned load-test run.",
          },
          {
            id: "i-unit",
            label: "Django Automated Unit Tests",
            value: "17 / 17 PASS",
            detail: "Added automated unit tests and tracked defects INV-PERF-01 to 03 in Jira.",
          },
        ],
        highlights: [
          "Tracked performance defects systematically as INV-PERF-01 to INV-PERF-03 in Jira.",
          "Verified via baseline vs. tuned JMeter-compatible .jtl runs.",
        ],
        deliverables: [".jtl Load Runs", "INV-PERF-01..03", "17 Unit Tests", "GitHub Actions CI"],
        evidence: "2026 personal performance-tuning lab on Docker Gunicorn stack.",
      },
    ],
  },
  "hospital-erp-prototype": {
    indexLabel: "03",
    shortTitle: "Hospital ERP",
    eyebrow: "003 — Odoo 18 Prototype",
    headline: "Containerized hospital ERP bridging procurement, pharmacy, and custom finance.",
    metrics: [
      { value: "5", label: "Connected Workflows" },
      { value: "Odoo 18", label: "Dockerized Stack" },
    ],
    pipeline: [
      {
        id: "fitgap",
        step: "01",
        label: "Odoo Fit-Gap Audit",
        sub: "Community Edition scope",
        artifact: "Isolated standard coverage vs. missing full accounting modules in Odoo CE.",
        visual: "discovery",
        summary:
          "Constraint-driven prototype analysis comparing requested hospital workflows against what Odoo Community Edition provides out of the box.",
        blueprint: [
          {
            id: "h-req",
            label: "Business Requirement",
            value: "5 workflows",
            detail:
              "Procurement, inventory, pharmacy operations, billing, AR/AP, and financial reporting.",
          },
          {
            id: "h-gap",
            label: "Identify CE Gap",
            value: "No Accounting suite",
            detail:
              "Standard Odoo Community Edition excludes the full Enterprise Accounting suite needed for hospital reporting.",
          },
          {
            id: "h-nat",
            label: "Evaluate Native",
            value: "Purchase + Invoicing",
            detail:
              "Kept standard RFQ, Purchase Orders, Inventory, and base Invoicing to avoid duplicating core ERP.",
          },
          {
            id: "h-ext",
            label: "Hybrid Design",
            value: "Custom add-ons",
            detail:
              "Bridged missing financial reporting and AR/AP views with custom Python/XML Odoo modules.",
          },
        ],
        highlights: [
          "Treated Community Edition limits as an engineering constraint rather than a blocker.",
          "Explicitly framed as a hybrid prototype without claiming parity with Odoo Enterprise Accounting.",
        ],
        deliverables: ["Fit-Gap Matrix", "Scope Breakdown", "Hybrid Design Plan"],
        evidence: "May 2026 freelance prototype engagement.",
      },
      {
        id: "flow",
        step: "02",
        label: "Workflow Modeling",
        sub: "Procurement → Pharmacy",
        artifact: "Unified purchasing, inventory, pharmacy stock, billing, AR/AP, and reporting.",
        visual: "schema",
        summary:
          "Connected 5 core hospital operational workflows into one unified relational flow inside Odoo 18 CE.",
        blueprint: [
          {
            id: "h-po",
            label: "Procurement",
            value: "RFQ → PO",
            detail: "Standard Odoo Purchase Requests for Quotation and confirmed Purchase Orders.",
          },
          {
            id: "h-inv",
            label: "Inventory",
            value: "Stock moves",
            detail: "Links incoming vendor deliveries directly to hospital stock locations.",
          },
          {
            id: "h-ph",
            label: "Pharmacy",
            value: "Stock ops",
            detail: "Connects pharmacy stock workflows to vendor purchasing and inventory.",
          },
          {
            id: "h-bill",
            label: "Billing & AR/AP",
            value: "Base + ext",
            detail:
              "Handles customer billing and vendor bills with receivables/payables extensions.",
          },
          {
            id: "h-rep",
            label: "Finance Reporting",
            value: "Custom views",
            detail:
              "Hospital-specific financial reporting extending beyond base Odoo CE Invoicing.",
          },
        ],
        highlights: [
          "Linked vendor purchasing through pharmacy stock into billing and financial reporting.",
          "Maintained single-source-of-truth relational records inside PostgreSQL.",
        ],
        deliverables: ["5-Workflow Model", "6-Step Constraint Flow"],
        evidence: "Verified inside hospital_erp Odoo prototype.",
      },
      {
        id: "addon",
        step: "03",
        label: "Python / XML Add-ons",
        sub: "Custom financial views",
        artifact: "Extended native Invoicing with hospital-specific financial reporting modules.",
        visual: "build",
        summary:
          "Implemented hospital-specific financial rules, AR/AP extensions, and reporting views directly on top of Odoo's relational models and security views.",
        blueprint: [
          {
            id: "h-xml",
            label: "XML Views & Menus",
            value: "Odoo UI layer",
            detail:
              "Custom reporting screens and extended forms integrated into native Odoo navigation.",
          },
          {
            id: "h-py",
            label: "Python Add-on Modules",
            value: "Models & rules",
            detail:
              "Hospital-specific financial rules and AR/AP extensions inheriting native Odoo models.",
          },
          {
            id: "h-sec",
            label: "Odoo Security Views",
            value: "Access control",
            detail: "Integrated directly with Odoo's relational access and security architecture.",
          },
        ],
        highlights: [
          "Reused standard Odoo modules instead of reinventing core purchasing or invoicing.",
          "Cleanly isolated custom add-ons for repeatable local deployment.",
        ],
        deliverables: ["Python Add-ons", "XML Views", "Security Rules"],
        evidence: "github.com/thunderclouds863/hospital-erp-odoo.",
      },
      {
        id: "docker",
        step: "04",
        label: "Docker Compose Setup",
        sub: "PostgreSQL · Seeded data",
        artifact: "Verified PO flow (P00001), invoice generation, and custom add-ons locally.",
        visual: "deploy",
        summary:
          "Orchestrated Odoo 18 Community Edition, custom add-ons, and PostgreSQL inside Docker Compose for reproducible local iteration prior to any server deployment.",
        blueprint: [
          {
            id: "h-dc",
            label: "Docker Compose",
            value: "Reproducible",
            detail:
              "Single-command local setup orchestrating Odoo 18 CE and PostgreSQL containers.",
          },
          {
            id: "h-odoo",
            label: "Odoo 18 CE + Add-ons",
            value: "hospital_erp",
            detail: "Mounts custom Python/XML modules alongside configured Purchase and Invoicing.",
          },
          {
            id: "h-pg",
            label: "PostgreSQL",
            value: "Seeded data",
            detail: "Loaded with sample hospital master data for end-to-end walkthroughs.",
          },
          {
            id: "h-ver",
            label: "PO P00001 & Invoice",
            value: "Verified locally",
            detail:
              "Confirmed Purchase Order entry P00001, invoice generation, and custom reporting views.",
          },
        ],
        highlights: [
          "Reproducible local prototype ready for iterative testing before cloud rollout.",
          "Public source repository available for inspection.",
        ],
        deliverables: ["docker-compose.yml", "Seeded Master Data", "PO P00001 Walkthrough"],
        evidence: "Verified locally in Docker Compose (May 2026).",
      },
    ],
  },
};

type ProjectSpotlightProps = {
  projects: readonly ProjectView[];
};

function ProjectSpotlight({ projects }: ProjectSpotlightProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const active = projects[activeIdx] ?? projects[0];
  if (!active) return null;

  const meta: SpotlightMeta = SPOTLIGHT_META[active.slug] ?? {
    indexLabel: String(activeIdx + 1).padStart(2, "0"),
    shortTitle: active.title,
    eyebrow: `${String(activeIdx + 1).padStart(2, "0")} · Case Study`,
    headline: active.summary || active.problem || active.title,
    metrics: [
      { value: "Owner", label: "Contribution Scope" },
      { value: `${active.stack.length}`, label: "Core Technologies" },
    ],
    pipeline: [
      {
        id: "p1",
        step: "01",
        label: "Analysis",
        sub: "Requirements",
        artifact: active.problem || active.summary,
      },
      {
        id: "p2",
        step: "02",
        label: "Delivery",
        sub: "Verified build",
        artifact: active.outcomes[0]?.statement || "Delivered working system.",
      },
    ],
  };

  const tags = [
    projectTypeLabel[active.type] ?? active.type,
    ...active.capabilities.map((c) => capabilityLabel[c] ?? c),
  ];

  function selectProject(idx: number) {
    const next = (idx + projects.length) % projects.length;
    setActiveIdx(next);
  }

  return (
    <div className="flex flex-col gap-7" data-project-spotlight="">
      {/* Selector pills + stepper */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Featured systems"
          className="flex flex-wrap items-center gap-2"
        >
          {projects.map((p, idx) => {
            const m = SPOTLIGHT_META[p.slug];
            const selected = idx === activeIdx;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectProject(idx)}
                className={cn(
                  "ease-pixel inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-all duration-300",
                  selected
                    ? "border-amber bg-amber text-bg shadow-pixel-amber font-medium"
                    : "border-border-strong bg-panel text-muted hover:bg-elevated hover:text-white",
                )}
              >
                <span className={selected ? "text-bg" : "text-green-dim"}>
                  {m?.indexLabel ?? String(idx + 1).padStart(2, "0")}
                </span>
                <span>{m?.shortTitle ?? p.title}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {/* Tactical 01 / 03 counter + hairline progress segment */}
          <div className="hidden items-center gap-3 sm:flex">
            <span className="font-display text-lg font-semibold tracking-tight text-white tabular-nums">
              {String(activeIdx + 1).padStart(2, "0")}
              <span className="text-muted/50 mx-1 font-normal">/</span>
              <span className="text-muted text-sm">{String(projects.length).padStart(2, "0")}</span>
            </span>
            <div className="bg-border-strong relative h-px w-16 overflow-hidden">
              <div
                className="bg-green ease-pixel absolute inset-y-0 left-0 origin-left transition-transform duration-500"
                style={{
                  width: "100%",
                  transform: `scaleX(${(activeIdx + 1) / Math.max(1, projects.length)})`,
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectProject(activeIdx - 1)}
              aria-label="Previous featured project"
              className="border-border-strong bg-panel hover:border-amber inline-flex size-10 items-center justify-center rounded-full border text-white transition-colors"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => selectProject(activeIdx + 1)}
              aria-label="Next featured project"
              className="border-border-strong bg-panel hover:border-amber inline-flex size-10 items-center justify-center rounded-full border text-white transition-colors"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Single-spotlight stage (borderless architectural feel with hairline dividers) */}
      <article
        key={active.slug}
        role="tabpanel"
        aria-label={active.title}
        className="border-border animate-fade-in grid gap-8 border-y py-8 lg:grid-cols-12 lg:gap-12 lg:py-10"
      >
        {/* Left ~52% */}
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-6">
          <div className="flex flex-col gap-3">
            <p className="text-label text-green">{meta.eyebrow}</p>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl lg:text-[2rem] lg:leading-[1.16]">
              {active.title}
            </h3>
            <p className="text-muted max-w-[54ch] text-sm leading-relaxed md:text-base">
              {meta.headline}
            </p>
          </div>

          {/* 2 Oversized Impact Metrics */}
          <div className="border-border grid grid-cols-2 gap-6 border-y py-6">
            {meta.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1">
                <span className="font-display text-3xl font-bold tracking-tight text-white tabular-nums md:text-4xl lg:text-5xl">
                  {metric.value}
                </span>
                <span className="text-meta text-muted text-xs">{metric.label}</span>
              </div>
            ))}
          </div>

          {/* Monochrome mono tech tags (no chunky filled pills) */}
          <ul
            aria-label="Technology stack"
            className="text-meta text-muted flex flex-wrap gap-x-3 gap-y-1 text-xs"
          >
            {active.stack.slice(0, 6).map((tech, i) => (
              <li key={tech} className="inline-flex items-center gap-3">
                {i > 0 ? (
                  <span aria-hidden="true" className="text-border-strong">
                    /
                  </span>
                ) : null}
                <span>{tech}</span>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
            <ProjectDetailsDrawer project={active} tags={tags} badge={meta.eyebrow} />
            {active.demoUrl ? (
              <a
                href={active.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber text-bg inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all hover:brightness-105"
              >
                Live Demo
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            ) : active.repoUrl ? (
              <a
                href={active.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border-strong bg-elevated hover:border-amber inline-flex min-h-9 items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs text-white transition-colors"
              >
                Source Code
                <Code2 aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
            <Link
              href={`/projects/${active.slug}`}
              prefetch={false}
              className="text-meta text-green hover:text-amber inline-flex min-h-9 items-center gap-1 px-1 text-xs underline-offset-4 hover:underline"
            >
              Full case study
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Right ~50% — 3D Architectural Monolith Stage + Glowing Horizontal Laser Beam */}
        <div className="min-w-0 lg:col-span-6">
          <MonolithStage
            key={active.slug}
            nodes={meta.pipeline}
            projectTitle={active.title}
            caseStudyHref={`/projects/${active.slug}`}
          />
        </div>
      </article>
    </div>
  );
}

export { ProjectSpotlight };
