import type { WorkSampleView } from "@/lib/views";

export type IdWorkSample = {
  title: string;
  artifactType: string;
  what: string;
  why: string;
  decision: string;
  caveat: string;
  tables: WorkSampleView["tables"];
};

export const ID_WORK_SAMPLES: Record<string, IdWorkSample> = {
  "user-stories": {
    title: "User stories",
    artifactType: "User stories (2 iterasi)",
    what: "Daftar kebutuhan fitur dari sudut pandang end user, disusun bertahap saat requirements planning dan design review.",
    why: "Supaya kebutuhan operasional user dan kebutuhan data tim machine learning bisa diterjemahkan jadi spesifikasi fitur yang singkat, jelas, dan bisa langsung dieksekusi developer.",
    decision:
      "Dari review iterasi 1, ada dua perubahan yang disepakati: notifikasi juga muncul sebagai in-app alert di dashboard (bukan cuma email dan WhatsApp), plus pengaturan baru agar user bisa atur sendiri interval update sensor.",
    caveat: "",
    tables: [
      {
        caption: "User story terpilih",
        columns: ["ID", "Iterasi", "User story"],
        rows: [
          {
            cells: [
              "US-01",
              "1",
              "Sebagai user, saya ingin login pakai email dan password agar bisa mengakses data monitoring akun saya secara aman dengan enkripsi.",
            ],
          },
          {
            cells: [
              "US-04",
              "1",
              "Sebagai user, saya ingin sistem menampilkan suhu, kelembapan, kecepatan angin, dan kualitas udara secara real-time di dashboard supaya mudah dipantau.",
            ],
          },
          {
            cells: [
              "US-05 (awal)",
              "1",
              "Sebagai user, saya ingin notifikasi email dan WhatsApp otomatis saat kondisi keluar dari batas nyaman supaya saya bisa cepat bertindak.",
            ],
          },
          {
            cells: [
              "US-05 (revisi)",
              "2",
              "Sebagai user, saya ingin website langsung menampilkan peringatan di layar, selain notifikasi email dan WhatsApp, saat kondisi keluar dari batas nyaman.",
            ],
          },
          {
            cells: [
              "US-08",
              "1",
              "Sebagai user (tim ML), saya ingin export data historis ke format CSV atau XLSX untuk analisis lanjutan dan training model.",
            ],
          },
          {
            cells: [
              "US-09 (baru)",
              "2",
              "Sebagai user, saya ingin bisa mengatur seberapa sering data sensor disimpan ke database dan di-refresh di website.",
            ],
          },
        ],
      },
    ],
  },

  "use-case-scenario": {
    title: "Use case scenario: Terima notifikasi",
    artifactType: "Use case scenario",
    what: "Spesifikasi detail interaksi antara aktor dan sistem—mulai dari pre-condition, main flow, alternative (error) flow, sampai post-condition—untuk use case Terima notifikasi versi revisi (iterasi 2).",
    why: "Memberi satu acuan yang sama buat developer dan QA agar jalur normal maupun kondisi gagal (seperti sensor gagal dibaca atau API notifikasi down) tertangani tanpa celah logika.",
    decision:
      "Logging error otomatis dan mekanisme retry dimasukkan untuk notifikasi yang gagal, lalu saat implementasi ditambah cooldown, delta threshold, dan notification coalescing supaya tidak spam dan nomor WhatsApp aman dari blokir.",
    caveat: "",
    tables: [
      {
        caption: "Use case scenario",
        columns: ["Komponen", "Deskripsi"],
        rows: [
          { cells: ["Use case", "Terima notifikasi (revisi, iterasi 2)"] },
          { cells: ["Aktor", "User"] },
          {
            cells: [
              "Deskripsi",
              "User menerima peringatan dini saat kondisi lingkungan melewati batas kenyamanan termal yang sudah diatur.",
            ],
          },
          {
            cells: [
              "Pre-conditions",
              "1. User sudah login.\n2. Sensor aktif dan preferensi user sudah tersimpan di database.",
            ],
          },
          {
            cells: [
              "Main flow",
              "1. Sistem membaca data lingkungan dari sensor sesuai interval yang diatur.\n2. Sistem membandingkan hasil bacaan dengan batas milik user.\n3. Kalau batas terlewati, sistem memunculkan pop-up / sticky alert di dashboard lalu mengirim notifikasi via email (user***@example.com) dan WhatsApp (+628xxxxxxxxxx).",
            ],
          },
          {
            cells: [
              "Alternative flows",
              'Sensor gagal dibaca: sistem menampilkan "Data sensor tidak tersedia, coba lagi nanti".\nNotifikasi gagal (API atau server down): sistem mencatat error ke log dan menjadwalkan kirim ulang setelah jeda tertentu.',
            ],
          },
          {
            cells: [
              "Post-conditions",
              "Sukses: user menerima peringatan real-time lengkap dengan rekomendasi tindakan.\nGagal: error tercatat di log dan peringatan muncul saat user membuka website.",
            ],
          },
        ],
      },
    ],
  },

  "use-case-model": {
    title: "Use case model: Inventory PT Tarindo",
    artifactType: "Use case diagram",
    what: "Pemetaan aktor dan use case sistem inventory usulan di PT Tarindo, termasuk batasan aksi untuk tiap role staf.",
    why: "Menyepakati scope sistem dan hak akses tiap divisi sebelum mulai coding, agar tiap role hanya melihat dan mengubah data sesuai tanggung jawabnya.",
    decision:
      "Administrasi mengelola semua master data, user, dan laporan. Gudang menangani barang masuk, barang keluar, dan stok. Purchasing menangani barang masuk, sementara Sales & Marketing menangani barang keluar. Semua role berbagi fitur login, reset password, dan logout.",
    caveat: "",
    tables: [
      {
        caption: "Aktor dan use case",
        columns: ["ID", "Use case", "Aktor"],
        rows: [
          { cells: ["UC-01", "Login", "Semua 4 aktor"] },
          { cells: ["UC-02", "Reset password", "Semua 4 aktor"] },
          { cells: ["UC-03", "Kelola barang", "Administrasi"] },
          { cells: ["UC-04", "Kelola barang masuk", "Administrasi, Gudang, Purchasing"] },
          {
            cells: ["UC-05", "Kelola barang keluar", "Administrasi, Gudang, Sales & Marketing"],
          },
          { cells: ["UC-06", "Kelola stok", "Administrasi, Gudang"] },
          { cells: ["UC-07", "Kelola user", "Administrasi"] },
          { cells: ["UC-08", "Lihat dan cetak laporan", "Administrasi"] },
          { cells: ["UC-09", "Logout", "Semua 4 aktor"] },
        ],
      },
    ],
  },

  "data-model": {
    title: "Data model (ERD)",
    artifactType: "ERD / class diagram",
    what: "Model relasional MySQL untuk 4 entitas (user, sensor_readings, settings, alert_logs) lengkap dengan tipe data, primary key, foreign key, dan relasinya.",
    why: "Menjaga integritas data, mencegah duplikasi data sensor yang masuk dengan frekuensi tinggi, dan memisahkan domain autentikasi, pengaturan preferensi, serta audit log notifikasi.",
    decision:
      "sensor_readings tidak dihubungkan langsung ke user supaya data sensor bisa dipakai bersama dengan efisien, dengan primary key BIGINT untuk pertumbuhan jangka panjang. Di level class, AuthController, SensorController, dan AlertController memisahkan business logic dari layer penyimpanan.",
    caveat:
      "Estimasi ukuran storage (sekitar 2,5 MB untuk ±35.000 entri per minggu) berasal dari simulasi 7 hari, bukan dari pemakaian production.",
    tables: [
      {
        caption: "Entitas",
        columns: ["Entitas", "Kolom utama", "Fungsi"],
        rows: [
          {
            cells: [
              "user",
              "id INT PK · username, email, phone (unique) · password (hashed) · otp (6 digit) · is_verified · verification_token, token_expiry · apikey (masked) · created_at",
              "Akun user, verifikasi, dan API key notifikasi WhatsApp",
            ],
          },
          {
            cells: [
              "settings",
              "id INT PK · user_id FK → user · temperature, humidity, wind speed min/max · air_quality_max · interval_update · updated_at",
              "Batas kenyamanan dan interval update tiap user",
            ],
          },
          {
            cells: [
              "sensor_readings",
              "id BIGINT PK · temperature, humidity, wind_speed, air_quality (FLOAT) · reading_time",
              "Data sensor frekuensi tinggi, dipakai bersama",
            ],
          },
          {
            cells: [
              "alert_logs",
              "id INT PK · user_id FK → user · sensor_id FK → sensor_readings · message · created_at",
              "Audit trail untuk setiap peringatan yang terkirim",
            ],
          },
        ],
      },
      {
        caption: "Relasi",
        columns: ["Dari", "Ke", "Kardinalitas"],
        rows: [
          { cells: ["user", "settings", "1 : 1 (has)"] },
          { cells: ["user", "alert_logs", "1 : N (receives)"] },
          { cells: ["sensor_readings", "alert_logs", "1 : N (triggers)"] },
        ],
      },
    ],
  },

  "process-to-be": {
    title: "Process map: as-is ke to-be",
    artifactType: "Activity diagram (swimlane)",
    what: "Model swimlane lintas divisi untuk rancangan baru di PT Tarindo, memperlihatkan alur antara Gudang, Sistem, Administrasi, Purchasing, dan Sales & Marketing di 3 gudang cabang.",
    why: "Di proses as-is ada bottleneck utama: Purchasing dan Sales harus menunggu rekap manual buku/Excel dari Administrasi dulu sebelum bisa cek stok atau ambil keputusan order.",
    decision:
      "Rekap stok dan pengecekan reorder level dipindah ke sistem secara real-time supaya Purchasing dan Sales bisa langsung jalan tanpa menunggu rekap Administrasi. Dua keputusan juga dipisah jelas: reorder level memicu pengisian ulang (PO), sementara order pelanggan dicek terhadap stok yang benar-benar tersedia.",
    caveat: "",
    tables: [
      {
        caption: "As-is (manual)",
        columns: ["Lane", "Aktivitas"],
        rows: [
          { cells: ["Gudang (tiap cabang)", "Mencatat barang masuk dan keluar di buku."] },
          {
            cells: [
              "Administrasi",
              "Menunggu laporan tiap cabang, merekap di Excel, lalu cetak laporan stok.",
            ],
          },
          {
            cells: [
              "Purchasing / Sales",
              "Baru bisa cek stok terhadap reorder level setelah laporan jadi, lalu ambil keputusan beli dan order.",
            ],
          },
        ],
      },
      {
        caption: "To-be (sistem)",
        columns: ["Lane", "Aktivitas"],
        rows: [
          { cells: ["Gudang", "Input barang masuk dan keluar langsung per cabang."] },
          {
            cells: [
              "Sistem",
              "Update stok otomatis → rekap dan simpan ke database → bandingkan stok dengan reorder level secara real-time.",
            ],
          },
          {
            cells: [
              "Purchasing",
              "Kalau stok ≤ reorder level: terima sinyal restock dan langsung buat Purchase Order (PO) ke supplier.",
            ],
          },
          {
            cells: [
              "Sales & Marketing",
              "Untuk tiap order pelanggan: cek stok tersedia vs. jumlah pesan. Cukup: konfirmasi order. Kurang: hold atau penuhi sebagian sambil info ke pelanggan, sementara kekurangannya masuk ke sinyal restock.",
            ],
          },
          {
            cells: [
              "Administrasi",
              "Buka dan cetak laporan harian atau bulanan langsung dari sistem tanpa rekap manual.",
            ],
          },
        ],
      },
    ],
  },

  "gap-analysis": {
    title: "Gap analysis",
    artifactType: "Gap analysis",
    what: "Perbandingan pencatatan inventory PT Tarindo saat ini (as-is) dengan kondisi target (to-be) yang dibutuhkan perusahaan.",
    why: "Memvalidasi root cause dari hasil observasi lapangan dan wawancara staf administrasi, supaya scope sistem benar-benar menjawab masalah bisnis utamanya.",
    decision:
      "Empat kapabilitas prioritas ditetapkan untuk web app terintegrasi lintas 3 gudang cabang, dibangun dengan metode Rapid Application Development (RAD).",
    caveat: "",
    tables: [
      {
        caption: "Gap analysis",
        columns: ["#", "As-is", "Kebutuhan to-be", "Status", "Solusi yang diputuskan"],
        rows: [
          {
            cells: [
              "1",
              "Pencatatan dan hitung stok masih manual di buku catatan.",
              "Otomasi dan integrasi pencatatan agar stok terhitung otomatis dan mudah di-edit.",
              "Belum terpenuhi",
              "Sistem inventory berbasis web.",
            ],
          },
          {
            cells: [
              "2",
              "Laporan stok sering telat karena transaksi menumpuk dan bergantung pada rekap tiap cabang.",
              "Integrasikan transaksi dari semua cabang secara real-time agar laporan cepat dan akurat.",
              "Belum terpenuhi",
              "Sistem inventory terpusat yang terhubung langsung ke 3 gudang cabang.",
            ],
          },
          {
            cells: [
              "3",
              "Order pelanggan sering tidak sinkron dengan stok tersedia karena info stok datang terlambat.",
              "Berikan akses info stok real-time untuk tim terkait.",
              "Belum terpenuhi",
              "Update stok otomatis real-time (barang keluar dan masuk).",
            ],
          },
          {
            cells: [
              "4",
              "Order bahan baku ke supplier sering meleset dari kebutuhan aktual tiap gudang.",
              "Sediakan data kebutuhan bahan baku yang akurat secara real-time.",
              "Belum terpenuhi",
              "Monitoring kebutuhan dengan ambang batas reorder level.",
            ],
          },
        ],
      },
    ],
  },

  "test-script-uat": {
    title: "Test script & UAT",
    artifactType: "Black-box test script + usability test",
    what: "Cuplikan black-box test script fungsional (total 35 skenario positif & negatif) plus hasil UAT / usability test pakai skala Likert 1–5 di 5 kriteria.",
    why: "Memastikan tiap fitur sesuai requirement, edge case seperti OTP expired atau API key invalid tertangani rapi, dan mengukur penerimaan end user sebelum rollout penuh.",
    decision:
      "Sistem diterima untuk implementasi: 35 dari 35 skenario Pass dan skor usability mencapai 93,33% (Sangat baik), lengkap dengan rekomendasi untuk fase pengembangan berikutnya.",
    caveat:
      "Skor usability berasal dari satu key user—yang juga berperan sebagai ML developer—menjawab 12 butir kuesioner. Jadi angka ini menggambarkan penerimaan key user tersebut, bukan sampel user luas.",
    tables: [
      {
        caption: "Black-box test script (cuplikan dari 35 skenario)",
        columns: ["#", "Fitur", "Skenario (input)", "Expected result", "Status"],
        rows: [
          {
            cells: [
              "1",
              "Login (positif)",
              "Email dan password valid (user***@example.com).",
              "Masuk ke dashboard; session tersimpan.",
              "Pass",
            ],
          },
          {
            cells: [
              "2",
              "Login (negatif)",
              "Email belum terdaftar (unreg***@example.com).",
              "Akses ditolak; tetap di halaman login dengan pesan error.",
              "Pass",
            ],
          },
          {
            cells: [
              "3",
              "Register (negatif)",
              "Format password tidak valid atau konfirmasi tidak cocok.",
              "Registrasi ditolak dengan pesan validasi yang spesifik.",
              "Pass",
            ],
          },
          {
            cells: [
              "4",
              "Forgot password (edge case)",
              "OTP sudah expired (> 2 menit).",
              "Kembali ke langkah email dengan pesan error.",
              "Pass",
            ],
          },
          {
            cells: [
              "5",
              "Notifikasi WhatsApp (positif)",
              "[MASKED_API_KEY] valid, lalu klik Activate.",
              "Status WhatsApp aktif; notifikasi terkirim saat batas terlewati.",
              "Pass",
            ],
          },
          {
            cells: [
              "6",
              "Notifikasi WhatsApp (negatif)",
              "[INVALID_API_KEY], lalu klik Activate.",
              "Aktivasi gagal dan muncul pesan error.",
              "Pass",
            ],
          },
          {
            cells: [
              "7",
              "Data export (positif)",
              "Pilih rentang tanggal dan format export (CSV/XLSX).",
              "File ter-download sesuai format dengan data akurat.",
              "Pass",
            ],
          },
        ],
      },
      {
        caption: "Usability test (12 item, Likert 1–5)",
        columns: ["Kriteria", "Jumlah item", "Skor"],
        rows: [
          { cells: ["Efficiency", "4", "2 × 5, 2 × 4"] },
          { cells: ["Effectiveness", "2", "2 × 5"] },
          { cells: ["Learnability", "3", "1 × 5, 2 × 4"] },
          { cells: ["Usefulness", "2", "2 × 5"] },
          { cells: ["Satisfaction", "1", "1 × 5"] },
          {
            cells: [
              "Total",
              "12",
              "(8 × 5 + 4 × 4) / 60 = 56 / 60 = 93,33% (Sangat baik, 80–100%)",
            ],
          },
        ],
      },
    ],
  },

  "overtime-approval-matrix": {
    title: "Matriks approval & business rules korporat (disamarkan)",
    artifactType: "Approval matrix & business rules",
    what: "Spesifikasi governance yang disamarkan dari Overtime Management System korporat—mengatur routing approval berjenjang sesuai struktur organisasi, validasi geofence kantor, dan aturan rekap HR otomatis.",
    why: "Form lembur manual dan thread email dulu makan waktu ~4 jam tiap siklus rekap HR dan bikin jejak approval tidak konsisten antar departemen.",
    decision:
      "Routing approval berbasis struktur organisasi dan verifikasi lokasi ditanam langsung ke alur pengajuan, sehingga atasan cukup klik approve di email dan rekap HR jadi otomatis dalam ~5 menit (pangkas cycle time ~95%).",
    caveat:
      "Nama departemen, identitas karyawan, dan ambang kebijakan internal sudah digeneralisasi demi kerahasiaan.",
    tables: [
      {
        caption: "Matriks routing approval berjenjang (disamarkan)",
        columns: ["Level Pengaju", "Approver Level 1", "Approver Level 2", "Validasi Akhir"],
        rows: [
          {
            cells: [
              "Staff / Operator",
              "Atasan Langsung",
              "Department Manager",
              "HR Operations (auto-recap)",
            ],
          },
          {
            cells: [
              "Supervisor / Lead",
              "Department Manager",
              "Division Head",
              "HR Operations (auto-recap)",
            ],
          },
        ],
      },
      {
        caption: "Business rules inti yang ditegakkan sistem",
        columns: ["Rule ID", "Business Rule", "Failure Handling"],
        rows: [
          {
            cells: [
              "BR-01",
              "Pengajuan wajib disertai check-in lokasi kantor/site yang terverifikasi.",
              "Blokir pengajuan dan minta user verifikasi lokasi dulu.",
            ],
          },
          {
            cells: [
              "BR-02",
              "Pengajuan otomatis dirutekan mengikuti hierarki struktur organisasi aktif.",
              "Eskalasi atasan yang belum terpetakan ke antrean HR Admin.",
            ],
          },
          {
            cells: [
              "BR-03",
              "Hanya pengajuan yang sudah full approved yang masuk ke export rekap payroll bulanan HR.",
              "Item pending atau rejected tetap ditandai di audit log.",
            ],
          },
        ],
      },
    ],
  },
};
