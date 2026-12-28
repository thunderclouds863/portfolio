/**
 * Server-side Indonesian translations for CMS content (Profile, Experience,
 * Education, Capabilities, Approach, Projects frontmatter, and UI labels).
 * Strictly preserves every verified fact, date, employer, and metric.
 */

export const ID_PROFILE = {
  headline:
    "System Analyst yang mengubah hambatan operasional menjadi sistem kerja yang terverifikasi.",
  subheadline: "System Analyst · Perbaikan Sistem Bisnis · Teknik Industri",
  location: "Jakarta Barat, Indonesia",
  availabilitySummary:
    "Terbuka untuk peluang kerja penuh waktu, proyek lepas (freelance), serta kolaborasi di bidang bisnis, teknologi, dan transformasi digital.",
  availableFrom: "Segera",
  responseTime: "Dalam 1–2 hari kerja",
  contactResponseTime: "Dalam 1–2 hari kerja",
  freelanceServices: [
    "Pengembangan perangkat lunak kustom",
    "Otomasi alur kerja",
    "Pemrosesan data",
    "Pelaporan otomatis",
  ],
  aboutParagraphs: [
    "Saya seorang System Analyst berlatar belakang Teknik Industri (Universitas Diponegoro, IPK 3,60) yang menghubungkan cara operasional berjalan di lapangan dengan bagaimana sistem bisnis dirancang, dibangun, dan divalidasi.",
    "Rekam jejak korporat terbaru:",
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
    "Berbeda dari perbaikan proses yang berhenti di bagan alir atau slide rekomendasi, saya membawa diagnosis operasional hingga menjadi sistem yang benar-benar berjalan—mendefinisikan aturan bisnis, matriks persetujuan, model UML/ERD, serta skrip UAT sebelum peluncuran.",
  languages: [{ language: "Bahasa Inggris", level: "Kemampuan kerja profesional", evidence: "" }],
} as const;

export const ID_EXPERIENCE: Record<
  string,
  { role: string; organization: string; highlights: readonly string[] }
> = {
  "cimory-corporate-people-analyst": {
    role: "HR Development Specialist – Corporate People Analyst (Perbaikan Sistem & Proses)",
    organization: "Cimory Group",
    highlights: [
      "Menggantikan kompilasi Excel manual selama 3+ jam dengan FPTK & Sourcing Database terpusat untuk 5 unit bisnis dan 25+ rekruter.",
      "Mengubah proses lembur menjadi sistem web berbasis persetujuan dengan pengecekan lokasi dan persetujuan email. Waktu rekap lembur HR turun dari sekitar 4 jam menjadi sekitar 5 menit.",
      "Menerjemahkan kebutuhan pelatihan sales menjadi Sales Academy LMS untuk tim penjualan Cimory dan Kanzler (diuji hingga 1.000 pengguna bersamaan), lalu diserahterimakan ke tim IT sebagai platform perusahaan.",
      "Merancang metode analisis beban kerja dan mengolah hasil pengukuran untuk menentukan kebutuhan tenaga kerja.",
      "Mengelola proses Formulir Manajemen Data Karyawan (FMDK) untuk promosi, mutasi, pengangkatan tetap, demosi, dan terminasi, termasuk validasi data dan persetujuan berjenjang.",
      "Mendukung migrasi HRIS ke Pro-Int: menangani kode organisasi seperti kode jabatan serta menyiapkan dan membersihkan data as-is.",
    ],
  },
  "cimory-talent-acquisition-excellence": {
    role: "HR Development Specialist – Corporate Talent Acquisition Excellence (Perbaikan Sistem)",
    organization: "Cimory Group",
    highlights: [
      "Membangun kompilator Excel VBA berbasis skema yang menstandarkan sekitar 17 berkas rekruter menjadi satu dataset terpadu.",
      "Mengotomatiskan sekitar 60–70% laporan rekrutmen mingguan Direksi (BOD), termasuk pembaruan otomatis dari Excel ke PowerPoint.",
      "Menjalankan operasional rekrutmen end-to-end lintas unit bisnis, berkoordinasi dengan hiring manager mulai dari sourcing, screening, penjadwalan wawancara, hingga pelacakan kandidat.",
    ],
  },
  "toyota-customer-relations": {
    role: "Customer Relations (System Analyst & Perbaikan Proses)",
    organization: "PT Toyota-Astra Motor",
    highlights: [
      "Mengotomatiskan QA untuk 1.000+ tiket live-chat bulanan menggunakan mesin NLP hibrida (aturan + TF-IDF), memangkas tinjauan seharian menjadi di bawah 30 menit.",
      "Membangun otomasi Excel VBA untuk analisis survei yang menghasilkan laporan PDF untuk 38 cabang, memangkas waktu olah dari 1 jam menjadi 5–10 menit.",
      "Melakukan analisis kesenjangan KPI dan akar masalah dengan Toyota Business Practices (TBP), lalu menyusun panduan troubleshooting dan alur probing.",
      "Berkontribusi pada SOP Emergency Roadside Assistance bagi agen melalui diskusi penyusunan (FGD) dan pembuatan diagram alir proses.",
      "Membuat peramalan trafik kontak pelanggan serta analisis varians aktual vs. proyeksi untuk perencanaan tahunan dan usulan anggaran BOD.",
      "Mendukung operasional chatbot: UAT, validasi alur respons, koordinasi vendor, verifikasi hasil kerja untuk persetujuan BAST, dan tinjauan konten kampanye.",
    ],
  },
  "dss-lab-coordinator": {
    role: "Koordinator Divisi Skill & Development",
    organization: "Laboratorium Sistem Pendukung Keputusan, Universitas Diponegoro",
    highlights: [
      "Memimpin asisten pelatih sebagai mentor utama pelatihan ExtendSim (80+ peserta), logika pemrograman Python (120+ peserta), dan IoT (50+ peserta).",
    ],
  },
  "dss-lab-staff-assistant": {
    role: "Staf Divisi Skill & Development; Asisten Laboratorium",
    organization: "Laboratorium Sistem Pendukung Keputusan, Universitas Diponegoro",
    highlights: [
      "Mengajar praktikum untuk 300+ mahasiswa: Python (180+), Arduino IoT (150+), sistem informasi MS Access, dan ExtendSim.",
      "Mengajar otomasi Excel VBA kepada mahasiswa akuntansi.",
      "Membimbing 100+ mahasiswa pada proyek Teknik Industri menggunakan MCDM dan Odoo ERP.",
    ],
  },
  "tarindo-administrative-intern": {
    role: "Magang Administrasi – Analisis & Perancangan Sistem",
    organization: "PT Tarindo, Pati",
    highlights: [
      "Menganalisis inventaris di 3 cabang produksi dan menemukan akar penyebab selisih stok serta keterlambatan pelaporan.",
      "Mengusulkan sistem inventaris terpusat dan membangun prototipe web menggunakan metode RAD.",
    ],
  },
  "freelance-system-analyst-developer": {
    role: "System Analyst & Pengembang Lepas (Freelance)",
    organization: "Mandiri (jarak jauh)",
    highlights: [
      "Menyelesaikan proyek bagi individu dan organisasi kecil, mulai dari penggalian kebutuhan hingga sistem yang berjalan.",
      "Membangun kustomisasi Odoo ERP, model simulasi FlexSim dan ExtendSim, alat Excel VBA, sistem informasi web, dan prototipe Arduino IoT.",
      "Merancang arsitektur dan merilis Keystone ERP v1.1.0 (ERP B2B modular single-tenant dengan Laravel 13, React 19 TypeScript, dan PostgreSQL 18) lengkap dengan 15 spesifikasi teknis, 26 Aturan Bisnis, Keuangan Dual-Mode (Operational Finance Lite & ekspor Accurate Online), 312 tes otomatis Pest (0 selisih rekonsiliasi pada 5.002 faktur), dan 8/8 skenario produksi aktif terverifikasi.",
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
      "Pengendalian Kualitas",
      "Ergonomi",
      "Rantai Pasok",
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
      "Saya menerjemahkan hambatan operasional menjadi kebutuhan yang jelas, aturan bisnis, matriks persetujuan, dan model data agar pemangku kepentingan serta tim teknik berbagi satu spesifikasi yang presisi.",
    activities: [
      "Memetakan alur kerja lintas divisi As-Is dan To-Be (diagram aktivitas swimlane).",
      "Melakukan analisis kesenjangan PIECES dan menerjemahkan kebutuhan operasional ke user story serta use case.",
      "Merancang model data relasional (ERD), aturan bisnis, dan matriks persetujuan berjenjang.",
      "Memvalidasi fitur yang dirilis melalui pengujian black-box, skrip UAT, dan umpan balik pengguna.",
    ],
  },
  process_improvement: {
    title: "Perbaikan Proses Bisnis",
    summary:
      "Berakar pada Teknik Industri, saya mendiagnosis hambatan manual di HR, operasional, dan rantai pasok memakai analisis akar masalah, pemodelan beban kerja, serta otomasi sistem yang tepat sasaran.",
    activities: [
      "Mengidentifikasi hambatan operasional dan mengukur pemborosan waktu siklus manual.",
      "Melakukan analisis kesenjangan KPI dan investigasi akar masalah (Toyota Business Practices / TBP).",
      "Merancang metodologi analisis beban kerja dan model peramalan trafik kontak.",
      "Menggantikan rekap spreadsheet berulang dengan pelaporan otomatis dan alur persetujuan digital.",
    ],
  },
  system_development: {
    title: "Pengembangan Sistem & Prototipe ERP",
    summary:
      "Perbaikan saya tidak berhenti di slide analisis. Saya membangun aplikasi web praktis, prototipe Odoo ERP, dan skrip otomasi, lalu memverifikasi keandalannya melalui UAT terstruktur dan uji beban.",
    activities: [
      "Membuat prototipe dan mengonfigurasi alur Odoo Community Edition dengan ekstensi kustom Python/XML.",
      "Membangun aplikasi web bisnis internal (Django, Python, SQL, Node.js) dengan kontrol akses berbasis peran.",
      "Mengotomatiskan alur data operasional dan pelaporan eksekutif (Excel VBA, Power Query, Power BI).",
      "Memverifikasi kesiapan sistem melalui skenario uji black-box, UAT, dan uji beban k6.",
    ],
  },
};

export const ID_CAPABILITY_LABELS: Record<string, string> = {
  system_analysis: "Analisis Sistem",
  process_improvement: "Perbaikan Proses",
  system_development: "Pengembangan Sistem",
  data: "Data & Analitik",
};

export const ID_PROJECT_TYPE_LABELS: Record<string, string> = {
  work: "Proyek Kerja",
  freelance: "Freelance",
  academic: "Akademik",
  personal: "Pribadi",
  organization: "Organisasi",
};

export const ID_TYPE_LABELS = ID_PROJECT_TYPE_LABELS;

export const ID_SCOPE_LABELS: Record<string, string> = {
  owner: "Penanggung jawab utama",
  core_team: "Tim inti",
  supporting: "Pendukung",
};

export const ID_FILTER_LABELS: Record<string, string> = {
  all: "Semua",
  analysis: "Analisis",
  process: "Proses",
  development: "Pengembangan",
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
      "Platform ERP B2B single-tenant modular dan keuangan operasional yang direkayasa dari riset 5 industri serta pemodelan UML/3NF hingga 312 tes otomatis PostgreSQL 18 dan sandbox aktif 24/7.",
    problem:
      "Perusahaan B2B berkembang (15–100 staf) kewalahan dengan spreadsheet: kebocoran stok, batch kedaluwarsa terlewat, batas kredit tak terkontrol, dan laporan akhir bulan terlambat, sementara ERP korporat terlalu mahal dan kaku.",
    role: "Systems Analyst, Arsitek Produk & Lead Engineer",
    outcomes: [
      "312 tes otomatis Pest (11.049 asersi) lulus di PostgreSQL 18 nyata dengan cakupan Requirements Traceability Matrix 100% (BR-01 s.d. BR-19) dan PHPStan Level 6 (0 galat).",
      "0 selisih rekonsiliasi (R-1 s.d. R-7) pada dataset 12 bulan berisi 5.002 faktur, 4.828 pembayaran, dan 10.399 mutasi stok, plus 0 kegagalan impor mentah Accurate Online (116 kolom Faktur & 14 kolom Penerimaan).",
      "Latensi API p95 produksi 92–210 ms, kueri P&L Operasional 5.002 faktur selesai dalam 15,6 ms, dan 3 tes konkurensi paralel proc_open lulus tanpa saldo stok atau kas negatif.",
      "8/8 skenario produksi lulus di Cloudflare + Render Singapore (512 MB RAM / 0,1 CPU) + Neon PostgreSQL 18 Singapore (DB_SSLMODE=require), termasuk Reset Demo aktif dalam 67 detik tanpa OOM.",
    ],
  },
  "fptk-sourcing-database": {
    summary:
      "Database terpusat FPTK (Permintaan Tenaga Kerja) dan sourcing kandidat yang dipakai 5 unit bisnis dan 25+ rekruter di Cimory Group.",
    problem:
      "Kompilasi data rekrutmen dari puluhan file Excel tersebar memakan waktu lebih dari 3 jam tiap minggu dan rentan inkonsistensi antar unit bisnis.",
    role: "HR Development Specialist – Corporate People Analyst (Pemilik Sistem)",
    outcomes: [
      "Menggantikan kompilasi Excel manual 3+ jam menjadi satu database terpusat yang digunakan 5 unit bisnis dan 25+ rekruter.",
    ],
  },
  "overtime-management-system": {
    summary:
      "Sistem manajemen lembur berbasis web dengan validasi lokasi, alur persetujuan email berjenjang, dan rekap otomatis bagi tim HR Cimory Group.",
    problem:
      "Pengajuan lembur manual berbasis formulir dan spreadsheet membuat tim HR menghabiskan sekitar 4 jam per siklus hanya untuk merekap dan memverifikasi data lembur.",
    role: "HR Development Specialist – Corporate People Analyst (Pemilik Sistem)",
    outcomes: ["Waktu rekap lembur HR turun dari sekitar 4 jam menjadi sekitar 5 menit."],
  },
  "hospital-erp-prototype": {
    summary:
      "Prototipe ERP rumah sakit berbasis Odoo 18 Community Edition dalam Docker Compose yang menghubungkan pengadaan, inventaris, farmasi, penagihan, dan laporan keuangan kustom.",
    problem:
      "Tidak semua kebutuhan rumah sakit dapat dipenuhi fitur standar Odoo Community Edition, khususnya karena modul Akuntansi penuh tidak tersedia di versi Community.",
    role: "System Analyst & Pengembang Lepas (Freelance)",
    outcomes: [
      "Menghasilkan prototipe ERP rumah sakit Odoo 18 Community terkontainerisasi yang menghubungkan pengadaan, inventaris, farmasi, penagihan, dan modul laporan keuangan Python/XML kustom di Docker Compose.",
    ],
  },
  "customer-chat-qa-engine": {
    summary:
      "Mesin QA otomasi live-chat pelanggan hibrida (berbasis aturan + TF-IDF NLP) untuk mengevaluasi 1.000+ tiket bulanan di PT Toyota-Astra Motor.",
    problem:
      "Evaluasi kualitas manual atas 1.000+ percakapan live-chat bulanan memakan waktu hampir seharian penuh dan sulit konsisten antar penilai.",
    role: "Customer Relations Intern – System Analyst & Perbaikan Proses",
    outcomes: [
      "Mengotomatiskan QA 1.000+ tiket live-chat bulanan dengan mesin NLP hibrida (aturan + TF-IDF), memangkas tinjauan seharian menjadi di bawah 30 menit.",
    ],
  },
  "sales-academy-lms": {
    summary:
      "Learning Management System (LMS) internal untuk pelatihan tim penjualan Cimory dan Kanzler yang diuji hingga 1.000 pengguna bersamaan.",
    problem:
      "Kebutuhan pelatihan dan evaluasi tim sales lintas wilayah belum terwadahi dalam satu platform terukur yang siap dipakai skala perusahaan.",
    role: "HR Development Specialist – Corporate People Analyst (Pemilik Sistem)",
    outcomes: [
      "Menerjemahkan kebutuhan pelatihan sales menjadi Sales Academy LMS (teruji untuk 1.000 pengguna bersamaan) dan diserahterimakan ke IT sebagai platform perusahaan.",
    ],
  },
  "thermal-comfort-monitoring": {
    summary:
      "Sistem informasi pemantauan kenyamanan termal berbasis IoT (Arduino MKR Wi-Fi 1010) dengan dasbor web waktu nyata dan hak cipta terdaftar (EC002025076498).",
    problem:
      "Pemantauan suhu, kelembapan, kualitas udara, dan kecepatan angin ruang kerja sebelumnya dilakukan manual tanpa riwayat tren atau ambang peringatan otomatis.",
    role: "Peneliti Skripsi & Kontributor Program Komputer",
  },
  "survey-report-automation": {
    summary:
      "Alat otomasi Excel VBA untuk mengolah data survei pelanggan dan menghasilkan laporan PDF otomatis untuk 38 cabang di PT Toyota-Astra Motor.",
    problem:
      "Pembuatan laporan survei per cabang secara manual memakan waktu sekitar 1 jam per siklus dan rawan kesalahan salin-tempel.",
    role: "Customer Relations Intern – System Analyst & Perbaikan Proses",
    outcomes: [
      "Memangkas waktu pemrosesan laporan survei 38 cabang dari 1 jam menjadi 5–10 menit.",
    ],
  },
  "recruitment-data-compiler": {
    summary:
      "Kompilator Excel VBA berbasis skema yang menyatukan ~17 file rekruter menjadi satu dataset standar serta mengotomatiskan 60–70% laporan mingguan Direksi.",
    problem:
      "Data pelamar tersebar di sekitar 17 file Excel dengan struktur kolom yang mudah bergeser, menghambat pembuatan laporan mingguan Direksi.",
    role: "HR Development Specialist – Corporate Talent Acquisition Excellence",
    outcomes: [
      "Menstandarkan ~17 file rekruter menjadi satu dataset dan mengotomatiskan 60–70% laporan rekrutmen mingguan Direksi (Excel ke PowerPoint).",
    ],
  },
  "inventory-system-django": {
    summary:
      "Sistem manajemen inventaris terpusat 3 cabang berbasis Django (RAD) untuk PT Tarindo (magang Jan–Feb 2024, terbit di E-Journal Undip Jun 2025), diperluas pada 2026 dengan lab optimasi performa.",
    problem:
      "Tiga cabang produksi bergantung pada pencatatan stok manual lokal (menyebabkan selisih stok dan keterlambatan laporan), dan pada volume 1.508 pesanan, tampilan tanpa paginasi mencapai latensi p95 9,68 detik dan payload HTML 1,38 MB.",
    role: "Magang Administrasi (Analisis Sistem & Prototipe); Rebuild Pribadi (2026)",
    outcomes: [
      "Merancang dan membangun sistem web RAD terpusat yang menghubungkan bahan baku, barang dalam proses (WIP), dan barang jadi—terbit di E-Journal Universitas Diponegoro (Jun 2025).",
      "Menjalankan uji performa multi-peran terautentikasi (15 VU, korelasi CSRF, parameterisasi CSV) dan menghapus kueri ganda/tanpa batas, memangkas latensi rata-rata /SI/order-list/ sebesar 97,3% (4.353 ms ke 119,7 ms) dan menaikkan throughput +470% (4,4 ke 25,1 TPS) dengan 0,00% galat serta 17/17 tes unit Django lulus.",
    ],
  },
  "e-commerce-1": {
    summary:
      "Aplikasi e-commerce katalog dan transaksi penuh untuk toko ritel kecil dengan pengelolaan produk, keranjang belanja, dan pesanan.",
    problem:
      "Pemesanan pelanggan melalui pesan chat menyulitkan pelacakan stok, total tagihan, dan riwayat transaksi.",
    role: "Pengembang Web Lepas (Freelance)",
  },
  "e-commerce-2": {
    summary:
      "Platform toko online generasi kedua dengan alur checkout ringkas, manajemen katalog, dan dasbor administrasi pesanan.",
    problem:
      "Proses pencatatan pesanan manual dan pembaruan katalog yang terpisah menghambat kecepatan pemenuhan pesanan pelanggan.",
    role: "Pengembang Web Lepas (Freelance)",
  },
  "equipment-loan-system": {
    summary:
      "Sistem informasi peminjaman dan pengembalian peralatan berbasis web untuk melacak ketersediaan alat, jadwal pinjam, dan status pengembalian.",
    problem:
      "Pencatatan peminjaman peralatan menggunakan buku log manual sering menyebabkan bentrok jadwal dan hilangnya jejak peminjam.",
    role: "System Analyst & Pengembang Web",
  },
  "library-system": {
    summary:
      "Sistem manajemen perpustakaan berbasis web yang menangani katalog buku, keanggotaan, peminjaman, pengembalian, dan denda keterlambatan.",
    problem:
      "Pencarian koleksi dan pencatatan sirkulasi buku secara manual memperlambat layanan anggota dan menyulitkan audit stok buku.",
    role: "System Analyst & Pengembang Web",
  },
  "donation-distribution-system": {
    summary:
      "Sistem informasi pengelolaan dan penyaluran donasi untuk mencatat penerimaan dana/barang, verifikasi penerima, dan pelaporan distribusi transparan.",
    problem:
      "Pencatatan donasi yang terpisah di beberapa lembar kerja menyulitkan pelacakan status penyaluran dan pelaporan akuntabilitas.",
    role: "System Analyst & Pengembang Web",
  },
  "hmti-letter-generator": {
    summary:
      "Alat pembuat surat resmi otomatis berbasis Python untuk Himpunan Mahasiswa Teknik Industri (HMTI) guna menstandarkan penomoran dan format surat.",
    problem:
      "Penyusunan surat organisasi secara manual di pengolah kata memakan waktu dan sering memunculkan ketidakkonsistenan nomor serta tata letak.",
    role: "Pengembang Otomasi Organisasi",
  },
  "muneng-village-administration": {
    summary:
      "Sistem informasi administrasi Desa Muneng untuk mendigitalisasi layanan surat warga, data kependudukan dasar, dan arsip permohonan.",
    problem:
      "Pembuatan surat keterangan warga secara manual menyebabkan antrean panjang dan menyulitkan penelusuran arsip permohonan sebelumnya.",
    role: "System Analyst & Pengembang Web",
  },
  "rnbc-competition-website": {
    summary:
      "Situs web resmi kompetisi bisnis RNBC untuk pendaftaran peserta, informasi lomba, pengumuman tahapan, dan pengelolaan berkas tim.",
    problem:
      "Informasi lomba dan pendaftaran tim yang tersebar di banyak tautan menyulitkan peserta serta panitia dalam memantau kelengkapan berkas.",
    role: "Pengembang Web Panitia",
  },
};
