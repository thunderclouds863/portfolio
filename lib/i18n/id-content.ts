/**
 * Server-side Indonesian translations for CMS content (Profile, Experience,
 * Education, Capabilities, Approach, Projects frontmatter, and UI labels).
 * Natural, conversational-professional Indonesian while keeping standard tech terms in English.
 * Strictly preserves every verified fact, date, employer, and metric.
 */

export const ID_PROFILE = {
  headline:
    "System Analyst yang mengubah bottleneck operasional jadi sistem yang benar-benar jalan.",
  subheadline: "System Analyst · Business System Improvement · Teknik Industri",
  location: "Jakarta Barat, Indonesia",
  availabilitySummary:
    "Terbuka untuk peluang kerja full-time, proyek freelance, dan kolaborasi di bidang bisnis, teknologi, dan transformasi digital.",
  availableFrom: "Segera",
  responseTime: "Biasanya balas dalam 1–2 hari kerja",
  contactResponseTime: "Biasanya balas dalam 1–2 hari kerja",
  freelanceServices: [
    "Custom software development",
    "Workflow automation",
    "Data processing",
    "Automated reporting",
  ],
  aboutParagraphs: [
    "Saya System Analyst dengan latar belakang Teknik Industri (Universitas Diponegoro, IPK 3,60) yang menjembatani cara operasional berjalan di lapangan dengan bagaimana sistem bisnis dirancang, dibangun, dan divalidasi.",
    "Pengalaman korporat terbaru:",
  ],
  aboutBullets: [
    {
      strong: "Cimory Group (Jun – Nov 2026):",
      text: "HR Development Specialist, Corporate People Analyst (Systems & Process Improvement) dan Corporate Talent Acquisition Excellence.",
    },
    {
      strong: "PT Toyota-Astra Motor (Okt 2025 – Jun 2026):",
      text: "Customer Relations, System Analyst & Process Improvement Intern.",
    },
  ],
  aboutClosing:
    "Perbaikan proses yang saya kerjakan tidak berhenti di flowchart atau slide rekomendasi. Saya bawa diagnosis operasional sampai jadi sistem yang jalan—lengkap dengan business rules, matriks approval, model UML/ERD, dan skrip UAT sebelum rollout.",
  languages: [
    { language: "Bahasa Inggris", level: "Professional working proficiency", evidence: "" },
  ],
} as const;

export const ID_EXPERIENCE: Record<
  string,
  { role: string; organization: string; highlights: readonly string[] }
> = {
  "cimory-corporate-people-analyst": {
    role: "HR Development Specialist – Corporate People Analyst (Systems & Process Improvement)",
    organization: "Cimory Group",
    highlights: [
      "Mengganti kompilasi Excel manual 3+ jam dengan FPTK & Sourcing Database terpusat yang dipakai 5 unit bisnis dan 25+ recruiter.",
      "Mengubah proses lembur jadi web app berbasis approval dengan cek lokasi dan approval lewat email. Waktu rekap lembur HR turun dari ~4 jam jadi ~5 menit.",
      "Menerjemahkan kebutuhan training sales jadi Sales Academy LMS untuk tim penjualan Cimory dan Kanzler (diuji hingga 1.000 concurrent users), lalu di-handover ke tim IT sebagai platform perusahaan.",
      "Merancang metode workload analysis dan mengolah hasil pengukuran untuk menentukan kebutuhan manpower.",
      "Mengelola proses Formulir Manajemen Data Karyawan (FMDK) untuk promosi, mutasi, pengangkatan tetap, demosi, dan terminasi—termasuk validasi data dan approval berjenjang.",
      "Mendukung migrasi HRIS ke Pro-Int: merapikan kode organisasi seperti kode jabatan serta menyiapkan dan membersihkan data as-is.",
    ],
  },
  "cimory-talent-acquisition-excellence": {
    role: "HR Development Specialist – Corporate Talent Acquisition Excellence (System Improvement)",
    organization: "Cimory Group",
    highlights: [
      "Membangun compiler Excel VBA berbasis skema yang menstandarkan ~17 file recruiter jadi satu dataset terpadu.",
      "Mengotomasi sekitar 60–70% laporan rekrutmen mingguan Direksi (BOD), termasuk auto-update dari Excel ke PowerPoint.",
      "Menjalankan operasional rekrutmen end-to-end lintas unit bisnis bersama hiring manager, mulai dari sourcing, screening, jadwal interview, sampai tracking kandidat.",
    ],
  },
  "toyota-customer-relations": {
    role: "Customer Relations (System Analyst & Process Improvement)",
    organization: "PT Toyota-Astra Motor",
    highlights: [
      "Mengotomasi QA untuk 1.000+ tiket live-chat per bulan pakai mesin NLP hibrida (rule-based + TF-IDF), memangkas review seharian jadi di bawah 30 menit.",
      "Membangun otomasi Excel VBA untuk analisis survei yang langsung generate laporan PDF buat 38 cabang—memangkas waktu olah dari 1 jam jadi 5–10 menit.",
      "Menganalisis gap KPI dan root cause pakai Toyota Business Practices (TBP), lalu menyusun panduan troubleshooting dan alur probing.",
      "Berkontribusi menyusun SOP Emergency Roadside Assistance untuk agen lewat FGD dan pembuatan flowchart proses.",
      "Membuat forecasting trafik kontak pelanggan dan analisis varians aktual vs. proyeksi untuk perencanaan tahunan dan proposal budget BOD.",
      "Mendukung operasional chatbot: UAT, validasi alur respons, koordinasi vendor, verifikasi deliverable buat approval BAST, dan review konten kampanye.",
    ],
  },
  "dss-lab-coordinator": {
    role: "Koordinator Divisi Skill & Development",
    organization: "Decision Support System Laboratory, Universitas Diponegoro",
    highlights: [
      "Memimpin tim asisten pelatih sebagai mentor utama pelatihan ExtendSim (80+ peserta), logika pemrograman Python (120+ peserta), dan IoT (50+ peserta).",
    ],
  },
  "dss-lab-staff-assistant": {
    role: "Staf Divisi Skill & Development; Asisten Laboratorium",
    organization: "Decision Support System Laboratory, Universitas Diponegoro",
    highlights: [
      "Mengajar praktikum untuk 300+ mahasiswa: Python (180+), Arduino IoT (150+), sistem informasi MS Access, dan ExtendSim.",
      "Mengajar otomasi Excel VBA untuk mahasiswa akuntansi.",
      "Membimbing 100+ mahasiswa di proyek Teknik Industri menggunakan MCDM dan Odoo ERP.",
    ],
  },
  "tarindo-administrative-intern": {
    role: "Administrative Intern – System Analysis & Design",
    organization: "PT Tarindo, Pati",
    highlights: [
      "Menganalisis alur inventory di 3 cabang produksi dan memetakan root cause selisih stok serta keterlambatan laporan.",
      "Mengusulkan sistem inventory terpusat dan membangun prototipe web pakai metode RAD.",
    ],
  },
  "freelance-system-analyst-developer": {
    role: "Freelance System Analyst & Developer",
    organization: "Independen (remote)",
    highlights: [
      "Menangani proyek untuk individu dan organisasi kecil, mulai dari discovery requirement sampai sistem yang bisa langsung dipakai.",
      "Membangun kustomisasi Odoo ERP, model simulasi FlexSim dan ExtendSim, tools Excel VBA, web app sistem informasi, dan prototipe Arduino IoT.",
      "Merancang arsitektur dan merilis Keystone ERP v1.1.0 (ERP B2B modular single-tenant dengan Laravel 13, React 19 TypeScript, PostgreSQL 18) lengkap dengan 15 spesifikasi teknis, 26 Business Rules, Dual-Mode Finance (Operational Finance Lite & export Accurate Online), 312 automated Pest tests (0 selisih rekonsiliasi di 5.002 invoice), dan 8/8 skenario production terverifikasi.",
    ],
  },
};

export const ID_EDUCATION: Record<
  string,
  {
    degree: string;
    major: string;
    thesis: string;
    focusAreas: readonly string[];
    achievements: readonly { title: string; issuer: string }[];
  }
> = {
  "diponegoro-university-industrial-engineering": {
    degree: "Sarjana (S.T.)",
    major: "Teknik Industri",
    thesis:
      "Perancangan Sistem Informasi Pemantauan Kenyamanan Termal dengan Metode Rapid Application Development",
    focusAreas: [
      "Sistem Informasi",
      "Sistem Produksi",
      "Quality Control",
      "Ergonomi",
      "Supply Chain",
    ],
    achievements: [],
  },
  "sman-2-purworejo": {
    degree: "SMA",
    major: "Matematika dan Ilmu Pengetahuan Alam (MIPA)",
    thesis: "",
    focusAreas: [],
    achievements: [
      {
        title: "Juara 2, Kompetisi Sains Informatika",
        issuer: "Cabang Dinas Pendidikan Wilayah VIII Provinsi Jawa Tengah",
      },
      {
        title: "Juara 2, Pelatihan dan Pembinaan Kursus Komputer",
        issuer: "Lembaga Pendampingan dan Pembinaan Olimpiade Sains (LPPO)",
      },
      {
        title: "Juara 2, Pelatihan dan Pembinaan Kursus Komputer",
        issuer: "Lembaga Pendampingan dan Pembinaan Olimpiade Sains (LPPO)",
      },
    ],
  },
};

export const ID_CAPABILITIES: Record<
  string,
  { title: string; summary: string; activities: readonly string[] }
> = {
  system_analysis: {
    title: "System Analyst",
    summary:
      "Menerjemahkan bottleneck operasional jadi requirement yang jelas, business rules, matriks approval, dan data model—biar stakeholder dan tim engineering punya satu pegangan yang presisi.",
    activities: [
      "Memetakan workflow lintas divisi As-Is dan To-Be (swimlane activity diagram).",
      "Menjalankan PIECES gap analysis dan menuangkan kebutuhan operasional ke user stories & use cases.",
      "Merancang relational data model (ERD), business rules, dan matriks approval berjenjang.",
      "Memvalidasi fitur yang dirilis lewat black-box testing, skrip UAT, dan feedback user.",
    ],
  },
  process_improvement: {
    title: "Business Process Improvement",
    summary:
      "Berbekal fondasi Teknik Industri, saya membedah bottleneck manual di HR, operasional, dan supply chain pakai root cause analysis, workload modeling, dan otomasi sistem yang tepat sasaran.",
    activities: [
      "Mengidentifikasi bottleneck operasional dan mengukur pemborosan cycle time manual.",
      "Menjalankan KPI gap analysis dan investigasi root cause (Toyota Business Practices / TBP).",
      "Merancang metodologi workload analysis dan model forecasting trafik kontak.",
      "Mengganti rekap spreadsheet berulang dengan automated reporting dan alur approval digital.",
    ],
  },
  system_development: {
    title: "System Development & ERP Prototyping",
    summary:
      "Perbaikan yang saya kerjakan tidak berhenti di slide analisis. Saya bangun web app internal, prototipe Odoo ERP, dan script otomasi—lalu uji keandalannya lewat UAT terstruktur dan load testing.",
    activities: [
      "Membuat prototipe dan konfigurasi workflow Odoo Community Edition dengan custom add-on Python/XML.",
      "Membangun web app bisnis internal (Django, Python, SQL, Node.js) dengan role-based access control.",
      "Mengotomasi alur data operasional dan reporting eksekutif (Excel VBA, Power Query, Power BI).",
      "Memverifikasi kesiapan sistem lewat black-box testing, UAT, dan load testing k6.",
    ],
  },
};

export const ID_CAPABILITY_LABELS: Record<string, string> = {
  system_analysis: "System Analysis",
  process_improvement: "Process Improvement",
  system_development: "System Development",
  data: "Data & Analytics",
};

export const ID_PROJECT_TYPE_LABELS: Record<string, string> = {
  work: "Proyek Kerja",
  freelance: "Freelance",
  academic: "Akademik",
  personal: "Personal",
  organization: "Organisasi",
};

export const ID_TYPE_LABELS = ID_PROJECT_TYPE_LABELS;

export const ID_SCOPE_LABELS: Record<string, string> = {
  owner: "Owner / PIC utama",
  core_team: "Core team",
  supporting: "Supporting",
};

export const ID_FILTER_LABELS: Record<string, string> = {
  all: "Semua",
  analysis: "Analysis",
  process: "Process",
  development: "Development",
  data: "Data",
};

export const ID_PROJECTS_META: Record<
  string,
  {
    summary: string;
    problem: string;
    role: string;
    outcomes?: readonly string[];
  }
> = {
  "keystone-erp": {
    summary:
      "Platform ERP B2B single-tenant modular dan operational finance, dibangun dari riset 5 industri serta pemodelan UML/3NF sampai 312 automated tests di PostgreSQL 18 dan live sandbox 24/7.",
    problem:
      "Bisnis B2B yang sedang tumbuh (15–100 staf) sering kewalahan pakai spreadsheet: stok bocor, batch kedaluwarsa terlewat, credit limit tak terkontrol, dan laporan akhir bulan telat—sementara ERP enterprise terlalu mahal dan kaku.",
    role: "Systems Analyst, Product Architect & Lead Engineer",
    outcomes: [
      "312 automated Pest tests (11.049 assertions) lulus di PostgreSQL 18 asli dengan coverage Requirements Traceability Matrix 100% (BR-01 s.d. BR-19) dan PHPStan Level 6 (0 error).",
      "0 selisih rekonsiliasi (R-1 s.d. R-7) di dataset 12 bulan berisi 5.002 invoice, 4.828 pembayaran, dan 10.399 mutasi stok, plus 0 kegagalan import mentah Accurate Online (116 kolom Faktur & 14 kolom Penerimaan).",
      "Latency API p95 di production 92–210 ms, query Operational P&L 5.002 invoice selesai dalam 15,6 ms, dan 3 parallel concurrency tests proc_open lulus tanpa stok atau kas negatif.",
      "8/8 skenario production lulus di Cloudflare + Render Singapore (512 MB RAM / 0,1 CPU) + Neon PostgreSQL 18 Singapore (DB_SSLMODE=require), termasuk live Demo Reset dalam 67 detik tanpa OOM.",
    ],
  },
  "fptk-sourcing-database": {
    summary:
      "Database terpusat FPTK (Permintaan Tenaga Kerja) dan sourcing kandidat yang dipakai 5 unit bisnis dan 25+ recruiter di Cimory Group.",
    problem:
      "Kompilasi data rekrutmen dari puluhan file Excel yang tersebar makan waktu 3+ jam setiap minggu dan rawan beda format antar unit bisnis.",
    role: "HR Development Specialist – Corporate People Analyst (System Owner)",
    outcomes: [
      "Mengganti kompilasi Excel manual 3+ jam jadi satu database terpusat yang dipakai 5 unit bisnis dan 25+ recruiter.",
    ],
  },
  "overtime-management-system": {
    summary:
      "Sistem manajemen lembur berbasis web dengan validasi lokasi, approval email berjenjang, dan rekap otomatis buat tim HR Cimory Group.",
    problem:
      "Pengajuan lembur manual lewat form dan spreadsheet bikin tim HR habis ~4 jam per siklus cuma untuk rekap dan verifikasi data.",
    role: "HR Development Specialist – Corporate People Analyst (System Owner)",
    outcomes: ["Waktu rekap lembur HR turun dari ~4 jam jadi ~5 menit."],
  },
  "hospital-erp-prototype": {
    summary:
      "Prototipe ERP rumah sakit berbasis Odoo 18 Community Edition di Docker Compose—menghubungkan procurement, inventory, farmasi, billing, dan laporan keuangan kustom.",
    problem:
      "Fitur bawaan Odoo Community Edition belum menutup semua kebutuhan rumah sakit, terutama karena modul Full Accounting tidak tersedia di versi Community.",
    role: "Freelance System Analyst & Developer",
    outcomes: [
      "Menghasilkan prototipe ERP rumah sakit Odoo 18 Community berbasis Docker yang menyambungkan procurement, inventory, farmasi, billing, dan modul laporan keuangan Python/XML kustom.",
    ],
  },
  "customer-chat-qa-engine": {
    summary:
      "Mesin QA otomatis buat live-chat pelanggan (hybrid rule-based + TF-IDF NLP) untuk menilai 1.000+ tiket per bulan di PT Toyota-Astra Motor.",
    problem:
      "Audit kualitas manual atas 1.000+ percakapan live-chat tiap bulan makan hampir seharian penuh dan sulit dijaga konsistensinya antar evaluator.",
    role: "Customer Relations Intern – System Analyst & Process Improvement",
    outcomes: [
      "Mengotomasi QA 1.000+ tiket live-chat bulanan pakai mesin NLP hibrida (rule-based + TF-IDF), memangkas review seharian jadi di bawah 30 menit.",
    ],
  },
  "sales-academy-lms": {
    summary:
      "Learning Management System (LMS) internal buat training tim sales Cimory dan Kanzler, sudah diuji hingga 1.000 concurrent users.",
    problem:
      "Kebutuhan training dan evaluasi tim sales lintas wilayah belum tertampung di satu platform terukur yang siap dipakai skala perusahaan.",
    role: "HR Development Specialist – Corporate People Analyst (System Owner)",
    outcomes: [
      "Menerjemahkan kebutuhan training sales jadi Sales Academy LMS (teruji untuk 1.000 concurrent users) lalu di-handover ke tim IT sebagai platform perusahaan.",
    ],
  },
  "thermal-comfort-monitoring": {
    summary:
      "Sistem informasi monitoring kenyamanan termal berbasis IoT (Arduino MKR Wi-Fi 1010) dengan dashboard web real-time dan hak cipta terdaftar (EC002025076498).",
    problem:
      "Pemantauan suhu, kelembapan, kualitas udara, dan kecepatan angin ruang kerja sebelumnya dilakukan manual tanpa riwayat tren atau alert otomatis.",
    role: "Peneliti Skripsi & Kontributor Program Komputer",
  },
  "survey-report-automation": {
    summary:
      "Tool otomasi Excel VBA untuk mengolah data survei pelanggan dan generate laporan PDF otomatis buat 38 cabang di PT Toyota-Astra Motor.",
    problem:
      "Bikin laporan survei per cabang secara manual makan waktu ~1 jam per siklus dan rawan salah copy-paste.",
    role: "Customer Relations Intern – System Analyst & Process Improvement",
    outcomes: ["Memangkas waktu olah laporan survei 38 cabang dari 1 jam jadi 5–10 menit."],
  },
  "recruitment-data-compiler": {
    summary:
      "Compiler Excel VBA berbasis skema yang menyatukan ~17 file recruiter jadi satu dataset standar serta mengotomasi 60–70% laporan mingguan Direksi.",
    problem:
      "Data pelamar tersebar di ~17 file Excel dengan struktur kolom yang gampang bergeser, menghambat penyusunan laporan mingguan Direksi.",
    role: "HR Development Specialist – Corporate Talent Acquisition Excellence",
    outcomes: [
      "Menstandarkan ~17 file recruiter jadi satu dataset dan mengotomasi 60–70% laporan rekrutmen mingguan Direksi (Excel ke PowerPoint).",
    ],
  },
  "inventory-system-django": {
    summary:
      "Sistem inventory terpusat 3 cabang berbasis Django (RAD) untuk PT Tarindo (magang Jan–Feb 2024, terbit di E-Journal Undip Jun 2025), diperluas di 2026 dengan performance lab.",
    problem:
      "Tiga cabang produksi masih mengandalkan catatan stok manual lokal (bikin selisih stok dan laporan telat), lalu di skala 1.508 order, halaman tanpa paginasi tembus latency p95 9,68 detik dengan payload HTML 1,38 MB.",
    role: "Administrative Intern (System Analysis & Prototype); Personal Rebuild (2026)",
    outcomes: [
      "Merancang dan membangun sistem web RAD terpusat yang menghubungkan raw material, WIP, dan finished goods—terbit di E-Journal Universitas Diponegoro (Jun 2025).",
      "Menjalankan load test multi-role terautentikasi (15 VU, CSRF correlation, CSV parameterization) dan membereskan duplicate/unbounded query, memangkas avg latency /SI/order-list/ sebesar 97,3% (4.353 ms ke 119,7 ms) dan menaikkan throughput +470% (4,4 ke 25,1 TPS) dengan 0,00% error serta 17/17 Django unit tests lulus.",
    ],
  },
  "e-commerce-1": {
    summary:
      "Aplikasi e-commerce katalog dan transaksi penuh untuk toko ritel kecil, lengkap dengan manajemen produk, keranjang belanja, dan order.",
    problem:
      "Order pelanggan lewat chat bikin pelacakan stok, total tagihan, dan riwayat transaksi gampang tercecer.",
    role: "Freelance Web Developer",
  },
  "e-commerce-2": {
    summary:
      "Platform toko online generasi kedua dengan alur checkout lebih ringkas, manajemen katalog, dan dashboard admin order.",
    problem:
      "Catat order manual dan update katalog yang terpisah memperlambat proses pemenuhan pesanan pelanggan.",
    role: "Freelance Web Developer",
  },
  "equipment-loan-system": {
    summary:
      "Web app peminjaman dan pengembalian alat untuk memantau ketersediaan barang, jadwal pinjam, dan status pengembalian.",
    problem:
      "Pencatatan peminjaman alat di buku log manual sering bikin jadwal bentrok dan jejak peminjam hilang.",
    role: "System Analyst & Web Developer",
  },
  "library-system": {
    summary:
      "Sistem manajemen perpustakaan berbasis web yang menangani katalog buku, keanggotaan, peminjaman, pengembalian, dan denda keterlambatan.",
    problem:
      "Pencarian koleksi dan catat sirkulasi buku secara manual memperlambat layanan anggota dan bikin audit stok buku ribet.",
    role: "System Analyst & Web Developer",
  },
  "donation-distribution-system": {
    summary:
      "Sistem informasi pengelolaan dan penyaluran donasi untuk mencatat penerimaan dana/barang, verifikasi penerima, dan laporan distribusi yang transparan.",
    problem:
      "Data donasi yang terpisah di beberapa spreadsheet menyulitkan tracking status penyaluran dan laporan pertanggungjawaban.",
    role: "System Analyst & Web Developer",
  },
  "hmti-letter-generator": {
    summary:
      "Tool pembuat surat resmi otomatis berbasis Python buat Himpunan Mahasiswa Teknik Industri (HMTI) supaya penomoran dan format surat konsisten.",
    problem:
      "Bikin surat organisasi manual di dokumen teks makan waktu dan sering bikin nomor surat atau layout tidak seragam.",
    role: "Developer Otomasi Organisasi",
  },
  "muneng-village-administration": {
    summary:
      "Sistem informasi administrasi Desa Muneng untuk mendigitalisasi layanan surat warga, data kependudukan dasar, dan arsip permohonan.",
    problem:
      "Pembuatan surat keterangan warga secara manual bikin antrean panjang dan menyulitkan pencarian arsip permohonan lama.",
    role: "System Analyst & Web Developer",
  },
  "rnbc-competition-website": {
    summary:
      "Website resmi kompetisi bisnis RNBC untuk pendaftaran peserta, info lomba, pengumuman tiap tahap, dan pengelolaan berkas tim.",
    problem:
      "Info lomba dan pendaftaran tim yang tersebar di banyak link bikin peserta dan panitia kesulitan memantau kelengkapan berkas.",
    role: "Web Developer Panitia",
  },
};
