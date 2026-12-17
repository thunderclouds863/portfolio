export type StageBlueprintStep = {
  id: string;
  label: string;
  value?: string;
  detail: string;
};

export type StageBlueprintDetail = {
  visual: "discovery" | "schema" | "build" | "qa" | "deploy";
  summary: string;
  blueprint: readonly StageBlueprintStep[];
  highlights: readonly string[];
  deliverables: readonly string[];
  evidence: string;
  bars?: readonly { label: string; value: string; pct: number; accent?: boolean }[];
};

/**
 * Verified per-stage architecture details for Arch.Stage modal inspection.
 * Kept separate from project-spotlight.tsx so it only ships in the lazy modal chunk.
 */
export const STAGE_BLUEPRINT_DETAILS: Record<string, StageBlueprintDetail> = {
  specs: {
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
  erd: {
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
  core: {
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
  qa: {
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
  sandbox: {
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
        detail: "Containerized Laravel + Caddy/Nginx runtime handling live traffic without OOM.",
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
  pieces: {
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
  uml: {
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
  rad: {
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
        detail: "Prevents accidental GET-prefetch deletion and keeps User/Partner creation atomic.",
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
  perf: {
    visual: "qa",
    summary:
      "Extended the prototype in 2026 with a multi-role authenticated load-testing lab (15 VUs, CSRF correlation, CSV parameterization) over 1,508 orders.",
    bars: [
      { label: "Baseline /SI/order-list/ avg latency (1.38 MB HTML)", value: "4,353 ms", pct: 100 },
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
  fitgap: {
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
  flow: {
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
        detail: "Handles customer billing and vendor bills with receivables/payables extensions.",
      },
      {
        id: "h-rep",
        label: "Finance Reporting",
        value: "Custom views",
        detail: "Hospital-specific financial reporting extending beyond base Odoo CE Invoicing.",
      },
    ],
    highlights: [
      "Linked vendor purchasing through pharmacy stock into billing and financial reporting.",
      "Maintained single-source-of-truth relational records inside PostgreSQL.",
    ],
    deliverables: ["5-Workflow Model", "6-Step Constraint Flow"],
    evidence: "Verified inside hospital_erp Odoo prototype.",
  },
  addon: {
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
  docker: {
    visual: "deploy",
    summary:
      "Orchestrated Odoo 18 Community Edition, custom add-ons, and PostgreSQL inside Docker Compose for reproducible local iteration prior to any server deployment.",
    blueprint: [
      {
        id: "h-dc",
        label: "Docker Compose",
        value: "Reproducible",
        detail: "Single-command local setup orchestrating Odoo 18 CE and PostgreSQL containers.",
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
};
