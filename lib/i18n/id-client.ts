/**
 * Lazy-loaded Indonesian UI & interactive copy dictionary.
 * Only fetched by the browser when locale === "id" (zero impact on default "en" / first-load JS).
 */
export const ID_CLIENT_DICT = {
  dock: {
    projects: { label: "Proyek", hint: "3 sistem unggulan" },
    about: { label: "Tentang", hint: "Profil, pendekatan & stack" },
    journey: { label: "Perjalanan", hint: "Linimasa karier interaktif" },
    contact: { label: "Kontak", hint: "Tautan langsung & buku CV" },
    cv: { label: "CV", hint: "CV interaktif lengkap" },
  },
  pullCord: {
    tooltip: "Tarik untuk ganti tema",
  },
  hero: {
    caption: "mengubah hambatan operasional menjadi sistem terverifikasi",
    reveal: "Tampilkan",
    backToDots: "Kembali ke titik",
    downloadCv: "Unduh CV",
    scroll: "Gulir",
  },
  spotlight: {
    viewDetails: "Lihat detail",
    liveDemo: "Demo Langsung",
    sourceCode: "Kode Sumber",
    fullCaseStudy: "Studi kasus lengkap",
    prevProject: "Proyek unggulan sebelumnya",
    nextProject: "Proyek unggulan berikutnya",
    inspectStage: "Inspeksi tahap",
    deliverable: "Keluaran",
    stage: "Tahap",
    analysis: "ANALISIS",
    verifiedBuild: "SISTEM TERVERIFIKASI",
    projects: {
      "keystone-erp": {
        eyebrow: "001 — ERP Perusahaan",
        headline:
          "ERP B2B modular single-tenant dibangun dari 15 spesifikasi formal hingga sandbox aktif 24/7.",
        metrics: [
          { value: "312", label: "Tes Otomatis Pest" },
          { value: "15.6ms", label: "Kueri P&L 5.002 Faktur" },
        ],
        pipeline: {
          specs: {
            label: "BRD & Riset Proses",
            sub: "5 industri B2B dinilai",
            artifact:
              "15 spesifikasi formal (BRD, PRD, FSD) + 26 Aturan Bisnis (BR-01 s.d. BR-26).",
          },
          erd: {
            label: "UML 2.5 & ERD 3NF",
            sub: "Order-to-Cash & RBAC",
            artifact:
              "Swimlane Activity, Sequence Posting Konkuren, ERD 3NF & matriks RBAC 5 peran.",
          },
          core: {
            label: "Inti Laravel 13 + React",
            sub: "PostgreSQL 18 · Single-tenant",
            artifact:
              "Keuangan Dual-Mode (P&L Operasional + ekspor Accurate Online) dengan buku besar Rupiah integer.",
          },
          qa: {
            label: "Rangkaian QA Multi-Lapis",
            sub: "11.049 asersi · PHPStan L6",
            artifact:
              "312 tes Pest, 0 selisih rekonsiliasi (R-1 s.d. R-7), 3 tes konkurensi paralel.",
          },
          sandbox: {
            label: "Sandbox Produksi Aktif",
            sub: "Cloudflare + Render + Neon",
            artifact: "8/8 skenario produksi lulus dengan Reset Demo otomatis dalam 67 detik.",
          },
        },
      },
      "inventory-system-django": {
        eyebrow: "002 — Riset Terpublikasi & Lab Performa",
        headline:
          "Sistem inventaris RAD terpusat 3 cabang yang dioptimasi hingga memangkas latensi rata-rata 97,3%.",
        metrics: [
          { value: "-97.3%", label: "Penurunan Latensi Rata-rata" },
          { value: "+470%", label: "Kenaikan Throughput (TPS)" },
        ],
        pipeline: {
          pieces: {
            label: "Analisis Kesenjangan PIECES",
            sub: "3 cabang produksi",
            artifact: "Memetakan pencatatan stok manual pada bahan baku, WIP, dan barang jadi.",
          },
          uml: {
            label: "UML 2.5 & 9 Modul",
            sub: "4 aktor · 38 endpoint",
            artifact: "9 use case mencakup Pembelian, Gudang, Administrasi, dan Penjualan.",
          },
          rad: {
            label: "Prototipe RAD Django",
            sub: "Python · SQLite · Docker",
            artifact:
              "Sistem web terpusat yang terbit di E-Journal Universitas Diponegoro (Jun 2025).",
          },
          perf: {
            label: "Uji Beban & Optimasi Kueri",
            sub: "15 VU · 1.508 pesanan",
            artifact:
              "Menurunkan /SI/order-list/ dari 4.353 ms ke 119,7 ms (4,4 → 25,1 TPS, 0% galat).",
          },
        },
      },
      "hospital-erp-prototype": {
        eyebrow: "003 — Prototipe Odoo 18",
        headline:
          "ERP rumah sakit terkontainerisasi yang menghubungkan pengadaan, farmasi, dan keuangan kustom.",
        metrics: [
          { value: "5", label: "Alur Kerja Terhubung" },
          { value: "Odoo 18", label: "Stack Dockerized" },
        ],
        pipeline: {
          fitgap: {
            label: "Audit Fit-Gap Odoo",
            sub: "Cakupan Community Edition",
            artifact:
              "Memisahkan cakupan modul standar vs. modul akuntansi penuh yang absen di Odoo CE.",
          },
          flow: {
            label: "Pemodelan Alur Kerja",
            sub: "Pengadaan → Farmasi",
            artifact:
              "Menyatukan pembelian, inventaris, stok farmasi, penagihan, AR/AP, dan pelaporan.",
          },
          addon: {
            label: "Add-on Python / XML",
            sub: "Tampilan keuangan kustom",
            artifact:
              "Memperluas Invoicing bawaan dengan modul laporan keuangan khusus rumah sakit.",
          },
          docker: {
            label: "Konfigurasi Docker Compose",
            sub: "PostgreSQL · Data awal",
            artifact: "Memverifikasi alur PO (P00001), pembuatan faktur, dan add-on kustom lokal.",
          },
        },
      },
    },
  },
  stageModal: {
    interactiveBlueprint: "Cetak Biru Interaktif",
    clickNode: "Klik node untuk inspeksi",
    whatWasDone: "Yang dikerjakan",
    deliverables: "Keluaran",
    evidence: "Bukti",
    prevStage: "Tahap sebelumnya",
    nextStage: "Tahap berikutnya",
    openCaseStudy: "Buka studi kasus lengkap",
    close: "Tutup cetak biru tahap",
  },
  drawer: {
    problem: "Permasalahan",
    roleScope: "Peran & ruang lingkup",
    keyOutcomes: "Hasil utama",
    capabilities: "Kapabilitas",
    techStack: "Teknologi",
    readCaseStudy: "Baca studi kasus lengkap",
    liveDemo: "Demo langsung",
    source: "Kode sumber",
  },
  journey: {
    showAll: "Lihat semua",
    sineWaveView: "Tampilan gelombang",
    readFull: "Baca detail peran",
    hideDetails: "Sembunyikan detail",
    present: "Sekarang",
    swipeExplore: "Geser kurva untuk jelajahi",
    milestonesHint: "tonggak karier · ketuk titik atau gunakan ← →",
  },
  approach: {
    stage: "TAHAP",
    exitCheckpoint: "Titik Verifikasi Akhir",
    realArtifact: "Artifak nyata:",
    previous: "[ < sebelumnya ]",
    next: "[ berikutnya > ]",
    checkpoints: {
      understand:
        "Pemangku kepentingan menyepakati masalah inti, KPI target, dan batasan ruang lingkup sebelum perancangan dimulai.",
      "map-as-is":
        "Setiap aktor, jeda serah terima, spreadsheet manual, dan pengecualian tersembunyi terlihat dalam satu peta bersama.",
      analyze:
        "Akar masalah diurutkan berdasarkan dampak operasional dan risiko integritas data didokumentasikan sejak awal.",
      "design-to-be":
        "Model data, alur persetujuan, aturan RBAC, dan kondisi batas disetujui tanpa asumsi ganda.",
      build:
        "Modul berjalan end-to-end dengan data uji realistis serta lulus tes unit dan smoke test di tiap iterasi.",
      verify:
        "Skrip UAT lulus, metrik sebelum-sesudah diverifikasi secara jujur, dan dokumentasi serah terima lengkap.",
    },
    stages: {
      understand: {
        title: "Pahami",
        description:
          "Setiap sistem dimulai dari lantai operasional, bukan editor kode. Saya duduk bersama pelaksana lapangan, menelusuri celah spreadsheet dan serah terima, lalu mengubah kebutuhan umum menjadi target terukur yang bisa diuji.",
      },
      "map-as-is": {
        title: "Petakan As-Is",
        description:
          "Saya mendokumentasikan bagaimana pekerjaan benar-benar berjalan lintas tim hari ini, bukan sekadar SOP rapi di atas kertas. Memetakan antrean tunggu, kebiasaan salin-tempel, dan jalur pintas langsung mengungkap kasus tepi yang harus ditangani sistem baru.",
      },
      analyze: {
        title: "Analisis",
        description:
          "Saya mendiagnosis akar masalah menggunakan PIECES, Toyota Business Practices (5 Whys), atau analisis Fit-Gap sembari mengaudit data sumber dari duplikasi, kunci hilang, dan risiko integritas sebelum merancang skema.",
      },
      "design-to-be": {
        title: "Rancang To-Be",
        description:
          "Saya mengubah aturan bisnis menjadi ERD ternormalisasi, transisi status, validasi field, dan matriks akses berbasis peran (RBAC) yang eksplisit, sekaligus menyusun kriteria penerimaan agar tim pengembang tidak menebak-nebak.",
      },
      build: {
        title: "Bangun",
        description:
          "Alih-alih menghilang berbulan-bulan, saya merilis prototipe berjalan, konfigurasi Odoo ERP, atau otomasi dalam siklus RAD singkat—memverifikasi tiap tahap dengan tes unit, data realistis, dan umpan balik pengguna.",
      },
      verify: {
        title: "Verifikasi",
        description:
          "Sistem baru dianggap selesai ketika pengguna nyata mengonfirmasi hambatan harian teratasi. Saya menjalankan uji black-box, UAT, dan uji beban pada jalur normal maupun gagal, lalu melaporkan hasil terverifikasi dan batasannya secara jujur.",
      },
    },
  },
  stack: {
    all: "--semua",
    usedIn: "Dipakai di:",
    level: "Tingkat:",
    hoverPrompt: "> gerakkan kursor atau arahkan ke baris keahlian untuk melihat bukti_",
    tapPrompt: "> ketuk keahlian di bawah untuk melihat bukti proyek_",
    locked: "TERKUNCI",
    ready: "SIAP",
    levels: {
      daily: "Pemakaian harian",
      project: "Berbasis proyek",
      learning: "Sedang dipelajari",
    },
    categories: {
      business_analysis: {
        label: "Analisis Bisnis & Perbaikan Proses",
        description:
          "Pemetaan proses, dokumentasi kebutuhan, pemodelan data, analisis akar masalah, dan validasi UAT.",
      },
      languages_frameworks: {
        label: "Bahasa Pemrograman & Framework",
        description: "Pengembangan aplikasi web internal, API backend, dan otomasi skrip.",
      },
      data_analytics: {
        label: "Data & Analitik",
        description: "Pemrosesan data operasional, pelaporan otomatis, dan dasbor keputusan.",
      },
      databases_storage: {
        label: "Basis Data & Penyimpanan",
        description: "Perancangan skema relasional 3NF, optimasi kueri, dan integritas data.",
      },
      testing_qa: {
        label: "Pengujian & Verifikasi Kualitas",
        description: "Pengujian black-box, tes otomatis, rekonsiliasi data, dan uji beban.",
      },
      enterprise_iot: {
        label: "Platform Enterprise, IoT & Simulasi",
        description: "Prototipe Odoo ERP, simulasi sistem industri, dan pemantauan IoT.",
      },
    },
  },
  contact: {
    heading: "Mari berdiskusi.",
    sendMessage: "Kirim pesan",
    copyEmail: "Salin email",
    copiedEmail: "Email tersalin",
    dialogTitle: "Kirim pesan",
    dialogDesc: "Biasanya membalas dalam 1–2 hari kerja.",
    clickCover: "Klik sampul untuk membuka",
  },
  contactForm: {
    name: "Nama",
    email: "Email",
    inquiryType: "Jenis keperluan",
    chooseType: "Pilih jenis keperluan",
    types: {
      job: "Peluang kerja penuh waktu",
      freelance: "Proyek lepas / freelance",
      collaboration: "Kolaborasi",
      other: "Lainnya",
    },
    message: "Pesan",
    consentPrefix:
      "Saya setuju nama, email, dan pesan ini diproses untuk menjawab pertanyaan saya sesuai ",
    privacyLink: "Kebijakan Privasi",
    submit: "[ Kirim pesan ]",
    submitting: "MENGIRIM...",
  },
  cvBook: {
    titlePrefix: "Curriculum Vitae — Halaman",
    close: "Tutup buku CV",
    prev: "Sebelumnya",
    next: "Berikutnya",
    swipeHint: "Geser atau ketuk sudut halaman untuk membalik",
    p1Eyebrow: "01 · Profil Eksekutif",
    p1Sub: "System Analyst · Perbaikan Sistem Bisnis",
    p1Body1:
      "Lulusan Teknik Industri (Universitas Diponegoro, IPK 3,60/4,00) yang menghubungkan cara operasional berjalan di lapangan dengan bagaimana sistem bisnis dirancang, dibangun, dan divalidasi.",
    p1Body2:
      "Berbeda dari perbaikan proses yang berhenti di bagan alir, saya membawa diagnosis operasional hingga menjadi sistem kerja nyata — lengkap dengan aturan bisnis, matriks persetujuan, model UML/ERD, dan skrip UAT sebelum peluncuran.",
    p2Eyebrow: "Kapabilitas Inti",
    p3Eyebrow: "02 · Pengalaman Utama",
    p4Eyebrow: "Sistem Terverifikasi Unggulan",
    p5Eyebrow: "03 · Teknologi & Kredensial",
    p6Eyebrow: "Dokumen Lengkap",
    p6Title: "Unduh CV lengkap untuk dibagikan.",
    p6Body:
      "Mencakup seluruh pencapaian peran, pendidikan, publikasi, dan kontak langsung dalam format PDF A4 siap cetak.",
    downloadPdf: "Unduh CV PDF Lengkap",
    openFullCv: "Buka Halaman /cv Interaktif Lengkap",
  },
  cvTools: {
    printA4: "Cetak / Simpan A4",
    copyEmail: "Salin email",
    emailCopied: "Email tersalin",
    sections: {
      "cv-profile": "Profil",
      "cv-experience": "Pengalaman",
      "cv-education": "Pendidikan",
      "cv-skills": "Keahlian",
      "cv-credentials": "Kredensial",
      "cv-projects": "Proyek",
    },
    allSkills: "Semua",
    allLevels: "Semua tingkat",
    daily: "Harian",
    project: "Proyek",
    learning: "Belajar",
    showingSkills: "Menampilkan",
    of: "dari",
    noMatchingSkills: "Tidak ada keahlian yang cocok dengan filter.",
    openCaseStudy: "Buka studi kasus",
    liveDemo: "Demo langsung",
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
