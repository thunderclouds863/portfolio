/**
 * Lazy-loaded Indonesian UI & interactive copy dictionary.
 * Natural, conversational-professional Indonesian while keeping standard tech terms in English.
 * Only fetched by the browser when locale === "id" (zero impact on default "en" / first-load JS).
 */
export const ID_CLIENT_DICT = {
  dock: {
    projects: { label: "Proyek", hint: "3 sistem unggulan" },
    about: { label: "Tentang", hint: "Profil, cara kerja & stack" },
    journey: { label: "Perjalanan", hint: "Timeline karier interaktif" },
    contact: { label: "Kontak", hint: "Link langsung & buku CV" },
    cv: { label: "CV", hint: "CV interaktif lengkap" },
  },
  pullCord: {
    tooltip: "Tarik buat ganti tema",
  },
  hero: {
    caption: "mengubah bottleneck operasional jadi sistem yang jalan",
    reveal: "Lihat Foto",
    backToDots: "Mode Dots",
    downloadCv: "Download CV",
    scroll: "Scroll",
  },
  spotlight: {
    viewDetails: "Lihat detail",
    liveDemo: "Live Demo",
    sourceCode: "Source Code",
    fullCaseStudy: "Baca case study",
    prevProject: "Proyek unggulan sebelumnya",
    nextProject: "Proyek unggulan berikutnya",
    inspectStage: "Cek detail stage",
    deliverable: "Deliverable",
    stage: "Stage",
    analysis: "ANALYSIS",
    verifiedBuild: "VERIFIED BUILD",
    projects: {
      "keystone-erp": {
        eyebrow: "001 — Enterprise ERP",
        headline:
          "ERP B2B modular single-tenant, dirancang dari 15 spesifikasi formal sampai live sandbox 24/7.",
        metrics: [
          { value: "312", label: "Automated Pest Tests" },
          { value: "15.6ms", label: "Query P&L 5.002 Invoice" },
        ],
        pipeline: {
          specs: {
            label: "BRD & Riset Proses",
            sub: "5 industri B2B dinilai",
            artifact:
              "15 spesifikasi formal (BRD, PRD, FSD) + 26 Business Rules (BR-01 s.d. BR-26).",
          },
          erd: {
            label: "UML 2.5 & 3NF ERD",
            sub: "Order-to-Cash & RBAC",
            artifact:
              "Swimlane Activity, Concurrent Posting Sequence, 3NF ERD & matriks RBAC 5 role.",
          },
          core: {
            label: "Laravel 13 + React Core",
            sub: "PostgreSQL 18 · Single-tenant",
            artifact:
              "Dual-Mode Finance (Operational P&L + export Accurate Online) dengan ledger Rupiah integer.",
          },
          qa: {
            label: "Multi-Layer QA Suite",
            sub: "11.049 assertions · PHPStan L6",
            artifact:
              "312 Pest tests, 0 selisih rekonsiliasi (R-1 s.d. R-7), dan 3 parallel concurrency tests.",
          },
          sandbox: {
            label: "Live Production Sandbox",
            sub: "Cloudflare + Render + Neon",
            artifact: "8/8 skenario production lolos dengan Demo Reset otomatis dalam 67 detik.",
          },
        },
      },
      "inventory-system-django": {
        eyebrow: "002 — Riset Terpublikasi & Perf Lab",
        headline:
          "Sistem inventory RAD terpusat untuk 3 cabang, di-tuning hingga latency rata-rata turun 97,3%.",
        metrics: [
          { value: "-97.3%", label: "Penurunan Avg Latency" },
          { value: "+470%", label: "Kenaikan Throughput (TPS)" },
        ],
        pipeline: {
          pieces: {
            label: "PIECES Gap Analysis",
            sub: "3 cabang produksi",
            artifact: "Memetakan pencatatan stok manual di raw material, WIP, dan finished goods.",
          },
          uml: {
            label: "UML 2.5 & 9 Modul",
            sub: "4 aktor · 38 endpoints",
            artifact: "9 use case mencakup Purchasing, Gudang, Administrasi, dan Sales.",
          },
          rad: {
            label: "Prototipe RAD Django",
            sub: "Python · SQLite · Docker",
            artifact:
              "Sistem web terpusat yang terbit di E-Journal Universitas Diponegoro (Jun 2025).",
          },
          perf: {
            label: "Load & Query Tuning",
            sub: "15 VU · 1.508 order",
            artifact:
              "Menurunkan /SI/order-list/ dari 4.353 ms ke 119,7 ms (4,4 → 25,1 TPS, 0% error).",
          },
        },
      },
      "hospital-erp-prototype": {
        eyebrow: "003 — Prototipe Odoo 18",
        headline:
          "ERP rumah sakit berbasis Docker yang menghubungkan procurement, farmasi, dan modul keuangan kustom.",
        metrics: [
          { value: "5", label: "Workflow Terhubung" },
          { value: "Odoo 18", label: "Stack Dockerized" },
        ],
        pipeline: {
          fitgap: {
            label: "Audit Fit-Gap Odoo",
            sub: "Scope Community Edition",
            artifact:
              "Memetakan fitur bawaan vs. modul full accounting yang belum tersedia di Odoo CE.",
          },
          flow: {
            label: "Pemodelan Workflow",
            sub: "Procurement → Farmasi",
            artifact:
              "Menyatukan purchasing, inventory, stok farmasi, billing, AR/AP, dan reporting.",
          },
          addon: {
            label: "Add-on Python / XML",
            sub: "Tampilan keuangan kustom",
            artifact:
              "Mengembangkan modul Invoicing bawaan dengan laporan keuangan khusus rumah sakit.",
          },
          docker: {
            label: "Setup Docker Compose",
            sub: "PostgreSQL · Seed data",
            artifact: "Memverifikasi alur PO (P00001), pembuatan invoice, dan add-on kustom lokal.",
          },
        },
      },
    },
  },
  stageModal: {
    interactiveBlueprint: "Blueprint Interaktif",
    clickNode: "Klik node buat cek detail",
    whatWasDone: "Yang dikerjakan",
    deliverables: "Deliverables",
    evidence: "Bukti",
    prevStage: "Stage sebelumnya",
    nextStage: "Stage berikutnya",
    openCaseStudy: "Buka case study lengkap",
    close: "Tutup blueprint stage",
  },
  drawer: {
    problem: "Masalah",
    roleScope: "Role & scope",
    keyOutcomes: "Hasil utama",
    capabilities: "Kapabilitas",
    techStack: "Tech stack",
    readCaseStudy: "Baca case study lengkap",
    liveDemo: "Live demo",
    source: "Source code",
  },
  journey: {
    showAll: "Lihat semua",
    sineWaveView: "Tampilan wave",
    readFull: "Lihat detail peran",
    hideDetails: "Tutup detail",
    present: "Sekarang",
    swipeExplore: "Geser kurva buat jelajah",
    milestonesHint: "milestone · ketuk titik atau pakai ← →",
  },
  approach: {
    stage: "STAGE",
    exitCheckpoint: "Exit Checkpoint",
    realArtifact: "Artifak asli:",
    previous: "[ < sebelumnya ]",
    next: "[ berikutnya > ]",
    checkpoints: {
      understand:
        "Stakeholder sepakat soal masalah inti, target KPI, dan batas scope sebelum masuk ke tahap desain.",
      "map-as-is":
        "Semua aktor, jeda handoff, spreadsheet manual, dan pengecualian di lapangan terlihat jelas dalam satu peta.",
      analyze:
        "Root cause diurutkan berdasarkan dampak operasional dan risiko integritas data dicatat sejak awal.",
      "design-to-be":
        "Data model, alur approval, aturan RBAC, dan edge case disepakati tanpa ruang tebak-tebakan.",
      build:
        "Modul jalan end-to-end dengan data uji realistis dan lolos unit test serta smoke check di tiap iterasi.",
      verify:
        "Skrip UAT lulus, metrik before-after diverifikasi apa adanya, dan dokumentasi handover lengkap.",
    },
    stages: {
      understand: {
        title: "Pahami",
        description:
          "Setiap sistem dimulai dari operasional di lapangan, bukan langsung buka code editor. Saya duduk bareng tim pelaksana, menelusuri celah di spreadsheet dan handoff, lalu merumuskan kebutuhan yang masih umum jadi target terukur.",
      },
      "map-as-is": {
        title: "Petakan As-Is",
        description:
          "Saya mencatat cara kerja yang benar-benar terjadi sehari-hari lintas tim, bukan cuma versi rapi di dokumen SOP. Memetakan waktu tunggu, kerja copy-paste, dan jalur pintas langsung membuka edge case yang wajib ditangani sistem baru.",
      },
      analyze: {
        title: "Analisis",
        description:
          "Saya bedah root cause pakai PIECES, Toyota Business Practices (5 Whys), atau Fit-Gap analysis sambil mengaudit data sumber dari duplikasi, key yang hilang, dan risiko integritas sebelum bikin skema.",
      },
      "design-to-be": {
        title: "Desain To-Be",
        description:
          "Aturan bisnis diterjemahkan jadi ERD ternormalisasi, transisi status, validasi field, dan matriks RBAC yang jelas, lengkap dengan acceptance criteria supaya tim developer tidak perlu menebak-nebak.",
      },
      build: {
        title: "Bangun",
        description:
          "Daripada menghilang berbulan-bulan, saya rilis prototipe yang bisa dicoba, konfigurasi Odoo ERP, atau otomasi dalam siklus RAD singkat—diverifikasi di tiap tahap pakai unit test, data realistis, dan feedback user.",
      },
      verify: {
        title: "Verifikasi",
        description:
          "Sistem baru dianggap beres kalau user di lapangan benar-benar merasakan bottleneck harian mereka teratasi. Saya jalankan black-box testing, UAT, dan load testing di jalur normal maupun gagal, lalu laporkan hasil dan batasannya secara jujur.",
      },
    },
  },
  stack: {
    all: "--all",
    usedIn: "Dipakai di:",
    level: "Level:",
    hoverPrompt: "> gerakkan kursor atau hover ke skill buat lihat bukti proyek_",
    tapPrompt: "> tap skill di bawah buat lihat bukti proyek_",
    locked: "LOCKED",
    ready: "READY",
    levels: {
      daily: "Dipakai harian",
      project: "Berbasis proyek",
      learning: "Lagi didalami",
    },
    categories: {
      business_analysis: {
        label: "Business Analysis & Process Improvement",
        description:
          "Process mapping, dokumentasi requirement, data modeling, root cause analysis, dan validasi UAT.",
      },
      languages_frameworks: {
        label: "Bahasa Pemrograman & Framework",
        description: "Pengembangan web app internal, backend API, dan script otomasi.",
      },
      data_analytics: {
        label: "Data & Analytics",
        description: "Pengolahan data operasional, automated reporting, dan dashboard keputusan.",
      },
      databases_storage: {
        label: "Database & Storage",
        description: "Desain skema relasional 3NF, query optimization, dan integritas data.",
      },
      testing_qa: {
        label: "Testing & QA",
        description: "Black-box testing, automated tests, rekonsiliasi data, dan load testing.",
      },
      enterprise_iot: {
        label: "Enterprise, IoT & Simulasi",
        description: "Prototipe Odoo ERP, simulasi sistem industri, dan monitoring IoT.",
      },
    },
  },
  contact: {
    heading: "Yuk diskusi.",
    sendMessage: "Kirim pesan",
    copyEmail: "Copy email",
    copiedEmail: "Email tersalin",
    dialogTitle: "Kirim pesan",
    dialogDesc: "Biasanya saya balas dalam 1–2 hari kerja.",
    clickCover: "Klik cover buat buka",
  },
  contactForm: {
    name: "Nama",
    email: "Email",
    inquiryType: "Keperluan",
    chooseType: "Pilih keperluan",
    types: {
      job: "Peluang kerja full-time",
      freelance: "Proyek freelance",
      collaboration: "Kolaborasi",
      other: "Lainnya",
    },
    message: "Pesan",
    consentPrefix:
      "Saya setuju nama, email, dan pesan ini dipakai untuk membalas pertanyaan saya sesuai ",
    privacyLink: "Kebijakan Privasi",
    submit: "[ Kirim pesan ]",
    submitting: "MENGIRIM...",
  },
  cvBook: {
    titlePrefix: "Curriculum Vitae — Halaman",
    close: "Tutup buku CV",
    prev: "Sebelumnya",
    next: "Berikutnya",
    swipeHint: "Geser atau tap ujung halaman buat membalik",
    p1Eyebrow: "01 · Profil Singkat",
    p1Sub: "System Analyst · Business System Improvement",
    p1Body1:
      "Lulusan Teknik Industri (Universitas Diponegoro, IPK 3,60/4,00) yang menjembatani cara operasional berjalan di lapangan dengan bagaimana sistem bisnis dirancang, dibangun, dan divalidasi.",
    p1Body2:
      "Perbaikan proses yang saya kerjakan tidak berhenti di flowchart. Saya bawa diagnosis operasional sampai jadi sistem yang jalan—lengkap dengan business rules, matriks approval, model UML/ERD, dan skrip UAT sebelum rollout.",
    p2Eyebrow: "Kapabilitas Utama",
    p3Eyebrow: "02 · Pengalaman Utama",
    p4Eyebrow: "Sistem Unggulan Terverifikasi",
    p5Eyebrow: "03 · Tech Stack & Kredensial",
    p6Eyebrow: "Dokumen Lengkap",
    p6Title: "Simpan versi lengkap CV ini.",
    p6Body:
      "Berisi detail pengalaman kerja, pendidikan, publikasi, dan kontak langsung dalam format PDF A4 siap cetak.",
    downloadPdf: "Download CV PDF Lengkap",
    openFullCv: "Buka Halaman /cv Interaktif",
  },
  cvTools: {
    printA4: "Print / Simpan A4",
    copyEmail: "Copy email",
    emailCopied: "Email tersalin",
    sections: {
      "cv-profile": "Profil",
      "cv-experience": "Pengalaman",
      "cv-education": "Pendidikan",
      "cv-skills": "Skill",
      "cv-credentials": "Kredensial",
      "cv-projects": "Proyek",
    },
    allSkills: "Semua",
    allLevels: "Semua level",
    daily: "Harian",
    project: "Proyek",
    learning: "Belajar",
    showingSkills: "Menampilkan",
    of: "dari",
    noMatchingSkills: "Belum ada skill yang cocok dengan filter ini.",
    openCaseStudy: "Buka case study",
    liveDemo: "Live demo",
  },
  capabilities: {
    pillarLead: "Pilar 01 // Fokus Utama",
    pillarPrefix: "Pilar",
    evidence: "Bukti",
    projectSingular: "proyek",
    projectPlural: "proyek",
    moreSuffix: "lainnya ->",
  },
} as const;

export type IdClientDict = typeof ID_CLIENT_DICT;
