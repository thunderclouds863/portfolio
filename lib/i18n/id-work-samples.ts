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
    what: "Kebutuhan fitur yang ditulis dari sudut pandang pengguna akhir, disusun secara iteratif selama perencanaan kebutuhan dan tinjauan desain.",
    why: "Untuk menerjemahkan kebutuhan operasional pengguna dan kebutuhan data tim machine learning menjadi spesifikasi fitur singkat yang dapat diuji dan langsung dikerjakan pengembang.",
    decision:
      "Tinjauan iterasi 1 menghasilkan dua perubahan yang disepakati: notifikasi juga tampil sebagai peringatan dalam aplikasi di dasbor (tidak hanya email dan WhatsApp), serta pengaturan baru bagi pengguna untuk mengubah interval pembaruan sensor.",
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
              "Sebagai pengguna, saya ingin masuk menggunakan email dan kata sandi agar dapat mengakses data pemantauan akun saya secara aman dengan enkripsi.",
            ],
          },
          {
            cells: [
              "US-04",
              "1",
              "Sebagai pengguna, saya ingin sistem menampilkan suhu, kelembapan, kecepatan angin, dan kualitas udara secara real-time di dasbor agar data mudah dipahami.",
            ],
          },
          {
            cells: [
              "US-05 (awal)",
              "1",
              "Sebagai pengguna, saya ingin notifikasi email dan WhatsApp otomatis saat kondisi keluar dari standar kenyamanan agar saya dapat bertindak cepat.",
            ],
          },
          {
            cells: [
              "US-05 (revisi)",
              "2",
              "Sebagai pengguna, saya ingin situs web menampilkan peringatan langsung, selain notifikasi email dan WhatsApp, saat kondisi keluar dari standar kenyamanan.",
            ],
          },
          {
            cells: [
              "US-08",
              "1",
              "Sebagai pengguna (tim ML), saya ingin mengekspor data historis dalam format CSV atau XLSX agar dapat digunakan untuk analisis lanjutan dan pelatihan model.",
            ],
          },
          {
            cells: [
              "US-09 (baru)",
              "2",
              "Sebagai pengguna, saya ingin mengatur seberapa sering data sensor dicatat ke basis data dan diperbarui di situs web.",
            ],
          },
        ],
      },
    ],
  },

  "use-case-scenario": {
    title: "Skenario use case: Terima notifikasi",
    artifactType: "Skenario use case",
    what: "Spesifikasi rinci interaksi antara aktor dan sistem, mencakup prasyarat, alur utama, alur alternatif (galat), dan pascakondisi untuk use case Terima notifikasi versi revisi (iterasi 2).",
    why: "Memberikan satu acuan bersama bagi pengembang dan QA agar jalur normal maupun jalur gagal—seperti pembacaan sensor gagal atau API notifikasi tidak terjangkau—tertangani tanpa celah logika.",
    decision:
      "Pencatatan galat otomatis dan pengiriman ulang dispesifikasikan untuk notifikasi yang gagal, serta waktu jeda (cooldown), ambang delta, dan penggabungan notifikasi ditambahkan saat implementasi guna mencegah spam dan risiko pemblokiran nomor WhatsApp.",
    caveat: "",
    tables: [
      {
        caption: "Skenario use case",
        columns: ["Komponen", "Deskripsi"],
        rows: [
          { cells: ["Use case", "Terima notifikasi (revisi, iterasi 2)"] },
          { cells: ["Aktor", "Pengguna"] },
          {
            cells: [
              "Deskripsi",
              "Pengguna menerima peringatan dini ketika kondisi lingkungan melewati batas kenyamanan termal yang telah ditetapkan.",
            ],
          },
          {
            cells: [
              "Prasyarat",
              "1. Pengguna sudah masuk ke sistem.\n2. Sensor aktif dan preferensi pengguna tersimpan di basis data.",
            ],
          },
          {
            cells: [
              "Alur utama",
              "1. Sistem membaca data lingkungan dari sensor pada interval yang ditentukan.\n2. Sistem membandingkan hasil pembacaan dengan batas milik pengguna.\n3. Jika batas terlampaui, sistem menampilkan pop-up / sticky alert di dasbor dan mengirim notifikasi melalui email (user***@example.com) dan WhatsApp (+628xxxxxxxxxx).",
            ],
          },
          {
            cells: [
              "Alur alternatif",
              'Pembacaan sensor gagal: sistem menampilkan "Data sensor tidak tersedia, coba lagi nanti".\nNotifikasi gagal (API atau server bermasalah): sistem mencatat galat dan menjadwalkan pengiriman ulang setelah interval tertentu.',
            ],
          },
          {
            cells: [
              "Pascakondisi",
              "Berhasil: pengguna menerima peringatan real-time beserta rekomendasi tindakan.\nGagal: galat dicatat dan peringatan ditampilkan saat pengguna membuka situs web.",
            ],
          },
        ],
      },
    ],
  },

  "use-case-model": {
    title: "Model use case: Inventaris PT Tarindo",
    artifactType: "Diagram use case",
    what: "Daftar aktor dan use case sistem inventaris usulan di PT Tarindo, lengkap dengan hak akses peran masing-masing staf.",
    why: "Menyepakati cakupan sistem dan hak akses per divisi sebelum pembangunan, sehingga setiap peran hanya melihat dan mengubah data yang menjadi tanggung jawabnya.",
    decision:
      "Administrasi mengelola seluruh data master, pengguna, dan laporan. Gudang menangani barang masuk, barang keluar, dan stok. Pembelian menangani barang masuk, sementara Penjualan & Pemasaran menangani barang keluar. Seluruh peran berbagi fungsi login, reset kata sandi, dan logout.",
    caveat: "",
    tables: [
      {
        caption: "Aktor dan use case",
        columns: ["ID", "Use case", "Aktor"],
        rows: [
          { cells: ["UC-01", "Login", "Seluruh 4 aktor"] },
          { cells: ["UC-02", "Reset kata sandi", "Seluruh 4 aktor"] },
          { cells: ["UC-03", "Kelola barang", "Administrasi"] },
          { cells: ["UC-04", "Kelola barang masuk", "Administrasi, Gudang, Pembelian"] },
          {
            cells: ["UC-05", "Kelola barang keluar", "Administrasi, Gudang, Penjualan & Pemasaran"],
          },
          { cells: ["UC-06", "Kelola stok", "Administrasi, Gudang"] },
          { cells: ["UC-07", "Kelola pengguna", "Administrasi"] },
          { cells: ["UC-08", "Lihat dan cetak laporan", "Administrasi"] },
          { cells: ["UC-09", "Logout", "Seluruh 4 aktor"] },
        ],
      },
    ],
  },

  "data-model": {
    title: "Model data (ERD)",
    artifactType: "ERD / diagram kelas",
    what: "Model relasional MySQL untuk 4 entitas (user, sensor_readings, settings, alert_logs) lengkap dengan tipe data, primary key, foreign key, dan relasinya.",
    why: "Menjaga integritas data, mencegah duplikasi rekaman sensor berfrekuensi tinggi, serta memisahkan autentikasi, pengaturan preferensi, dan log audit peringatan ke domain masing-masing.",
    decision:
      "sensor_readings tidak dihubungkan langsung ke user agar data sensor dapat digunakan bersama secara efisien, dengan primary key BIGINT untuk pertumbuhan jangka panjang. Pada level kelas, AuthController, SensorController, dan AlertController memisahkan logika bisnis dari penyimpanan.",
    caveat:
      "Angka penyimpanan (sekitar 2,5 MB untuk sekitar 35.000 entri per minggu) berasal dari simulasi 7 hari, bukan dari penggunaan produksi.",
    tables: [
      {
        caption: "Entitas",
        columns: ["Entitas", "Kolom utama", "Tujuan"],
        rows: [
          {
            cells: [
              "user",
              "id INT PK · username, email, phone (unik) · password (ter-hash) · otp (6 digit) · is_verified · verification_token, token_expiry · apikey (disamarkan) · created_at",
              "Akun, verifikasi, dan kunci notifikasi WhatsApp",
            ],
          },
          {
            cells: [
              "settings",
              "id INT PK · user_id FK → user · temperature, humidity, wind speed min/max · air_quality_max · interval_update · updated_at",
              "Batas kenyamanan dan interval pembaruan tiap pengguna",
            ],
          },
          {
            cells: [
              "sensor_readings",
              "id BIGINT PK · temperature, humidity, wind_speed, air_quality (FLOAT) · reading_time",
              "Data sensor berfrekuensi tinggi, digunakan bersama",
            ],
          },
          {
            cells: [
              "alert_logs",
              "id INT PK · user_id FK → user · sensor_id FK → sensor_readings · message · created_at",
              "Jejak audit untuk setiap peringatan yang terkirim",
            ],
          },
        ],
      },
      {
        caption: "Relasi",
        columns: ["Dari", "Ke", "Kardinalitas"],
        rows: [
          { cells: ["user", "settings", "1 : 1 (memiliki)"] },
          { cells: ["user", "alert_logs", "1 : N (menerima)"] },
          { cells: ["sensor_readings", "alert_logs", "1 : N (memicu)"] },
        ],
      },
    ],
  },

  "process-to-be": {
    title: "Peta proses: as-is ke to-be",
    artifactType: "Diagram aktivitas (swimlane)",
    what: "Model swimlane lintas divisi untuk rancangan baru di PT Tarindo, memperlihatkan interaksi antara Gudang, Sistem, Administrasi, Pembelian, dan Penjualan & Pemasaran di 3 gudang cabang.",
    why: "Proses as-is memiliki hambatan utama: Pembelian dan Penjualan harus menunggu rekap manual buku/Excel dari Administrasi sebelum bisa mengecek stok atau memutuskan pesanan.",
    decision:
      "Rekap stok dan pemeriksaan reorder-level dipindahkan ke dalam sistem secara real-time sehingga Pembelian dan Penjualan dapat bertindak tanpa menunggu rekap administrasi. Dua keputusan dipisahkan: reorder level memicu pengisian ulang (purchase order), sedangkan pesanan pelanggan dicek terhadap stok yang benar-benar tersedia.",
    caveat: "",
    tables: [
      {
        caption: "As-is (manual)",
        columns: ["Jalur", "Aktivitas"],
        rows: [
          { cells: ["Gudang (tiap cabang)", "Mencatat barang masuk dan keluar di buku."] },
          {
            cells: [
              "Administrasi",
              "Menunggu laporan dari tiap cabang, merekap di Excel, lalu mencetak laporan stok.",
            ],
          },
          {
            cells: [
              "Pembelian / Penjualan",
              "Mengecek stok terhadap reorder level baru setelah laporan siap, lalu memutuskan pembelian dan pesanan.",
            ],
          },
        ],
      },
      {
        caption: "To-be (sistem)",
        columns: ["Jalur", "Aktivitas"],
        rows: [
          { cells: ["Gudang", "Mencatat barang masuk dan keluar per cabang."] },
          {
            cells: [
              "Sistem",
              "Memperbarui stok otomatis → merekap dan menyimpan ke basis data → membandingkan stok dengan reorder level secara real-time.",
            ],
          },
          {
            cells: [
              "Pembelian",
              "Jika stok ≤ reorder level: menerima sinyal pengisian ulang dan membuat purchase order ke pemasok.",
            ],
          },
          {
            cells: [
              "Penjualan & Pemasaran",
              "Untuk setiap pesanan pelanggan: mengecek stok tersedia terhadap jumlah pesanan. Stok cukup: konfirmasi pesanan. Tidak cukup: menahan atau memenuhi sebagian dan menginformasikan pelanggan, sementara kekurangannya masuk ke pengisian ulang.",
            ],
          },
          {
            cells: [
              "Administrasi",
              "Membuka dan mencetak laporan harian atau bulanan langsung dari sistem tanpa rekap manual.",
            ],
          },
        ],
      },
    ],
  },

  "gap-analysis": {
    title: "Analisis kesenjangan (Gap analysis)",
    artifactType: "Analisis kesenjangan",
    what: "Perbandingan pencatatan inventaris PT Tarindo saat ini (as-is) dengan kondisi target (to-be) yang dibutuhkan perusahaan.",
    why: "Memvalidasi akar masalah yang ditemukan melalui observasi lapangan dan wawancara staf administrasi agar cakupan sistem benar-benar menyelesaikan masalah bisnis utama.",
    decision:
      "Empat kapabilitas prioritas ditetapkan untuk aplikasi web terintegrasi lintas 3 gudang cabang, dibangun menggunakan Rapid Application Development (RAD).",
    caveat: "",
    tables: [
      {
        caption: "Analisis kesenjangan",
        columns: ["#", "As-is", "Kebutuhan to-be", "Status", "Solusi yang diputuskan"],
        rows: [
          {
            cells: [
              "1",
              "Pencatatan dan perhitungan stok dilakukan manual di buku tulis.",
              "Mengotomasi dan mengintegrasikan pencatatan agar stok terhitung otomatis dan dapat diperbarui.",
              "Belum terpenuhi",
              "Sistem inventaris berbasis web.",
            ],
          },
          {
            cells: [
              "2",
              "Laporan stok terlambat karena transaksi menumpuk dan bergantung pada rekap tiap cabang.",
              "Mengintegrasikan transaksi dari setiap cabang secara real-time untuk pelaporan cepat dan akurat.",
              "Belum terpenuhi",
              "Sistem inventaris terpusat yang terhubung langsung ke 3 gudang cabang.",
            ],
          },
          {
            cells: [
              "3",
              "Pesanan pelanggan tidak sesuai stok tersedia karena informasi stok datang terlambat.",
              "Memberikan informasi stok real-time kepada tim.",
              "Belum terpenuhi",
              "Pembaruan stok otomatis secara real-time (barang keluar dan masuk).",
            ],
          },
          {
            cells: [
              "4",
              "Pemesanan bahan baku ke pemasok tidak sesuai kebutuhan aktual tiap gudang.",
              "Menyediakan data kebutuhan bahan baku yang akurat dan real-time.",
              "Belum terpenuhi",
              "Pemantauan kebutuhan dengan ambang batas reorder level.",
            ],
          },
        ],
      },
    ],
  },

  "test-script-uat": {
    title: "Skrip pengujian dan UAT",
    artifactType: "Skrip uji black-box + uji kegunaan",
    what: "Cuplikan skrip uji fungsional black-box (total 35 skenario positif dan negatif) serta uji penerimaan pengguna / kegunaan pada skala Likert 1–5 di 5 kriteria.",
    why: "Memastikan setiap fitur memenuhi kebutuhan, kasus tepi seperti OTP kedaluwarsa atau API key tidak valid tertangani, serta mengukur penerimaan pengguna akhir sebelum peluncuran penuh.",
    decision:
      "Sistem diterima untuk implementasi: 35 dari 35 skenario lulus dan skor kegunaan mencapai 93,33% (Sangat baik), diikuti rekomendasi untuk tahap pengembangan berikutnya.",
    caveat:
      "Skor kegunaan berasal dari satu pengguna kunci, yang juga merupakan pengembang machine learning, menjawab 12 butir pertanyaan. Angka ini mencerminkan penerimaan pengguna kunci tersebut, bukan sampel pengguna luas.",
    tables: [
      {
        caption: "Skrip uji black-box (contoh dari 35 skenario)",
        columns: ["#", "Fitur", "Skenario (masukan)", "Hasil yang diharapkan", "Status"],
        rows: [
          {
            cells: [
              "1",
              "Login (positif)",
              "Email dan kata sandi valid (user***@example.com).",
              "Masuk ke dasbor; sesi tersimpan.",
              "Lulus",
            ],
          },
          {
            cells: [
              "2",
              "Login (negatif)",
              "Email belum terdaftar (unreg***@example.com).",
              "Akses ditolak; tetap di halaman login dengan pesan galat.",
              "Lulus",
            ],
          },
          {
            cells: [
              "3",
              "Registrasi (negatif)",
              "Format kata sandi tidak valid atau konfirmasi tidak cocok.",
              "Registrasi ditolak dengan pesan validasi spesifik.",
              "Lulus",
            ],
          },
          {
            cells: [
              "4",
              "Lupa kata sandi (kasus tepi)",
              "OTP yang sudah kedaluwarsa (> 2 menit).",
              "Kembali ke langkah email dengan pesan galat.",
              "Lulus",
            ],
          },
          {
            cells: [
              "5",
              "Notifikasi WhatsApp (positif)",
              "[MASKED_API_KEY] valid, lalu Aktifkan.",
              "Status WhatsApp menjadi aktif; notifikasi terkirim saat batas terlewati.",
              "Lulus",
            ],
          },
          {
            cells: [
              "6",
              "Notifikasi WhatsApp (negatif)",
              "[INVALID_API_KEY], lalu Aktifkan.",
              "Aktivasi gagal dengan pesan galat.",
              "Lulus",
            ],
          },
          {
            cells: [
              "7",
              "Ekspor data (positif)",
              "Rentang tanggal dan format ekspor (CSV/XLSX).",
              "Berkas terunduh sesuai format dengan data akurat.",
              "Lulus",
            ],
          },
        ],
      },
      {
        caption: "Uji kegunaan (12 butir, Likert 1–5)",
        columns: ["Kriteria", "Jumlah butir", "Skor"],
        rows: [
          { cells: ["Efisiensi", "4", "2 × 5, 2 × 4"] },
          { cells: ["Efektivitas", "2", "2 × 5"] },
          { cells: ["Kemudahan dipelajari", "3", "1 × 5, 2 × 4"] },
          { cells: ["Kebermanfaatan", "2", "2 × 5"] },
          { cells: ["Kepuasan", "1", "1 × 5"] },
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
    title: "Matriks persetujuan & aturan bisnis korporat (disamarkan)",
    artifactType: "Matriks persetujuan & aturan bisnis",
    what: "Spesifikasi tata kelola yang disamarkan dari Sistem Manajemen Lembur korporat, mendefinisikan alur persetujuan bertingkat sesuai struktur organisasi, validasi geofence kantor, dan aturan rekap HR otomatis.",
    why: "Formulir lembur manual dan rangkaian email memakan waktu ~4 jam per siklus rekap HR dan menimbulkan jejak persetujuan yang tidak konsisten lintas departemen.",
    decision:
      "Menanamkan perutean persetujuan berbasis struktur organisasi dan verifikasi lokasi langsung ke alur pengajuan sehingga persetujuan cukup satu klik di email dan rekap HR terbentuk otomatis dalam ~5 menit (pengurangan waktu siklus ~95%).",
    caveat:
      "Nama departemen, identitas karyawan, dan ambang kebijakan internal telah digeneralisasi demi kerahasiaan.",
    tables: [
      {
        caption: "Matriks perutean persetujuan bertingkat (disamarkan)",
        columns: ["Tingkat Pengaju", "Penyetuju Level 1", "Penyetuju Level 2", "Validasi Akhir"],
        rows: [
          {
            cells: [
              "Staf / Operator",
              "Atasan Langsung",
              "Manajer Departemen",
              "Operasional HR (rekap otomatis)",
            ],
          },
          {
            cells: [
              "Supervisor / Lead",
              "Manajer Departemen",
              "Kepala Divisi",
              "Operasional HR (rekap otomatis)",
            ],
          },
        ],
      },
      {
        caption: "Aturan bisnis inti yang ditegakkan sistem",
        columns: ["ID Aturan", "Aturan Bisnis", "Penanganan Kegagalan"],
        rows: [
          {
            cells: [
              "BR-01",
              "Pengajuan wajib disertai verifikasi lokasi check-in kantor/situs.",
              "Blokir pengajuan dan minta verifikasi lokasi.",
            ],
          },
          {
            cells: [
              "BR-02",
              "Pengajuan dirutekan otomatis berdasarkan hierarki struktur organisasi aktif.",
              "Eskalasikan atasan yang belum terpetakan ke antrean Admin HR.",
            ],
          },
          {
            cells: [
              "BR-03",
              "Hanya pengajuan yang disetujui penuh yang masuk ke ekspor rekap penggajian bulanan HR.",
              "Item tertunda atau ditolak tetap ditandai di log audit.",
            ],
          },
        ],
      },
    ],
  },
};
