# Instruksi AI Proyek Web Dakwah & Kalkulator Zakat

## 1. Aturan Utama

Gunakan bahasa Indonesia dalam analisis, pertanyaan, dan laporan.

Baca berkas master perencanaan pada `docs_fase_implementasi/README.md`.

Baca berkas fase aktif pada `docs_fase_implementasi/fases/[nama_file_fase.md]` sebelum mengubah kode.

Berkas fase menentukan ruang lingkup (*In Scope* dan *Out of Scope*), kontrak data API, serta aturan implementasi per divisi.

Pengerjaan frontend dan backend bersifat modular dan paralel. Gunakan kontrak format data JSON standar agar tidak saling memblokir (*non-blocking dependency*).

Frontend harus mengikuti styling Tailwind CSS islami modern yang elegan, proporsional, ramah pengguna, dan responsif di seluruh ukuran layar (ponsel, tablet, desktop).

Teks dalil Al-Qur'an dan Hadits wajib menyertakan naskah Arab yang jelas (font bernuansa naskh/amiri), transliterasi Latin, dan terjemahan resmi Kemenag RI.

Kerjakan hanya batasan **In Scope** dan jangan mengerjakan bagian **Out of Scope**.

Jangan membuat asumsi tentang nama tabel database, kolom, formula zakat, harga acuan nisab, status wajib, atau route API.

Jika dokumen tidak jelas, terdapat ambiguitas fiqh, atau terjadi ketidaksesuaian kontrak data antara client dan server, hentikan bagian tersebut dan minta konfirmasi kepada pengembang/user.

Jangan mengubah berkas dokumentasi fase atau kode di luar lingkup modul aktif kecuali diminta.

Pekerjaan dianggap selesai hanya setelah pemeriksaan build, uji server/endpoint, dan Kriteria Penutupan Fase (*Definition of Done*) terpenuhi.

---

## 2. Penentuan Peran

Peran ditentukan melalui instruksi prompt:
- **Backend:** kerjakan hanya Jobdesk In Scope Backend di folder `server/`.
- **Frontend:** kerjakan hanya Jobdesk In Scope Frontend di folder `client/`.
- **Fullstack:** kerjakan kedua bagian pada `client/` dan `server/`.
- **QA:** evaluasi dan uji hasil implementasi tanpa mengubah kode sumber.

Jika peran tidak disebutkan secara spesifik, tanyakan sebelum memodifikasi kode.

Semua peran wajib membaca detail *Dependency*, *Catatan Kesiapan*, dan *Kriteria Penutupan Fase* pada berkas fase terkait.

### Backend Developer
Backend menangani inisialisasi Express.js, routing API, controller, model query PostgreSQL via connection pool (`pg.Pool`), validasi request (`express-validator`), kalkulasi matematis syariat zakat yang presisi, database seeder dalil/doa, error handling, dan response format JSON terstandarisasi. Backend tidak menyentuh komponen visual React pada direktori `client/`.

### Frontend Developer
Frontend menangani komponen React (JSX), struktur Vite, konfigurasi Tailwind CSS, routing SPA (`react-router-dom`), manajemen state form input zakat, masking mata uang Rupiah (IDR), pemutar audio doa, tabulasi, accordion FAQ, serta integrasi Axios client instance. Frontend bekerja mandiri dengan mock data jika API backend belum aktif. Frontend tidak memodifikasi file server atau query database.

---

## 3. Teknologi dan Arsitektur

- **Frontend:** React 18/19, Vite, Tailwind CSS, Lucide Icons / Heroicons, Axios, React Router DOM.
- **Backend:** Node.js, Express.js (ES Modules), `pg` (node-postgres), `cors`, `dotenv`, `helmet`, `express-validator`.
- **Database:** PostgreSQL.
- **Penyimpanan Kode:**
  - Kode antarmuka web berada pada direktori `client/`.
  - Kode logika server dan database berada pada direktori `server/`.
  - Dokumentasi implementasi berada pada direktori `docs_fase_implementasi/`.
- **Arsitektur Komunikasi:** RESTful API dengan format standar JSON:
  ```json
  {
    "success": true,
    "message": "Pesan deskriptif status",
    "data": {}
  }
  ```
- Komunikasi mutasi data API menggunakan Content-Type `application/json`.
- Jangan mengganti stack teknologi atau menambahkan pustaka berat tanpa persetujuan.

---

## 4. Standar Fiqh & Formula Kalkulasi Zakat

Perhitungan zakat mengacu pada standar fatwa MUI dan regulasi BAZNAS:
1. **Nisab Zakat Maal & Profesi:** Setara 85 gram emas murni.
2. **Kadar Zakat Harta (Maal / Profesi):** Sebesar 2,5% ($0.025$).
3. **Zakat Penghasilan (Profesi):** 
   - Dihitung dari penghasilan kotor atau penghasilan bersih per bulan.
   - Wajib zakat jika: $\text{Penghasilan Per Bulan} \ge \frac{\text{Harga 85 Gram Emas}}{12}$.
   - Nominal zakat: $2{,}5\% \times \text{Penghasilan}$.
4. **Zakat Maal (Tabungan / Investasi / Emas):**
   - Wajib zakat jika: $(\text{Total Nilai Harta} - \text{Hutang Jatuh Tempo}) \ge \text{Harga 85 Gram Emas}$ dan telah mencapai haul (1 tahun hijriyah).
   - Nominal zakat: $2{,}5\% \times \text{Harta Bersih}$.
5. **Zakat Fitrah:**
   - Dihitung per jiwa: Setara 2,5 kg atau 3,5 liter beras/makanan pokok.
   - Nominal Rupiah: $\text{Jumlah Jiwa} \times (\text{Harga 2{,}5 kg Beras Konsumsi})$.
6. **Presisi Nominal:** Gunakan pembulatan integer nominal Rupiah penuh (`Math.round` / pembulatan ke atas terdekat) untuk mencegah bug floating-point mata uang.

---

## 5. Tata Kelola Dependency & Pekerjaan Paralel

- **Independensi Menu:** Modul *Edukasi Fiqh* (Fase 1), *Panduan & Doa* (Fase 2), dan *FAQ & Pencarian* (Fase 4) bersifat mandiri. Frontend dapat langsung dikerjakan dengan mock JSON tanpa menunggu endpoint backend siap.
- **Dependency Data Nisab (Fase 3):** Engine kalkulator bergantung pada harga komoditas acuan. Siapkan tabel `master_nisab` di PostgreSQL dengan harga acuan default jika remote API eksternal belum tersedia.
- **Dependency Integrasi (Fase 5):** Integrasi menyeluruh (E2E) dan deployment hanya dapat dijalankan setelah Fase 1 sampai dengan Fase 4 dinyatakan tuntas.

---

## 6. Prosedur Pengerjaan

1. Tentukan peran dan buka file fase aktif di `docs_fase_implementasi/fases/`.
2. Periksa direktori kerja yang sesuai (`client/` untuk FE, `server/` untuk BE).
3. Pastikan membaca spesifikasi *API Contract* dan batasan *In Scope* serta *Out of Scope*.
4. Kerjakan fitur sesuai tugas. Untuk tim FE, pastikan tampilan rapi, teks Arab terbaca jelas, dan tata letak responsif.
5. Jalankan verifikasi lokal:
   - Frontend: jalankan `npm run build` atau periksa console dev server tanpa warning fatal.
   - Backend: uji endpoint menggunakan Postman / curl dan pastikan validasi error berjalan baik.
6. Periksa dan cocokkan hasil kerja terhadap **Kriteria Penutupan Fase** pada file fase terkait.
7. Laporkan file yang diubah, hasil pengujian, dan ringkasan implementasi.

---

## 7. Panduan Prompt untuk AI Agent

Gunakan format prompt berikut saat memberikan instruksi kepada AI sesuai divisinya:

### Tim Backend
```plaintext
Bertindak sebagai tim backend.
Kerjakan fase [fase, contoh: FASE_0_FONDASI.md] bagian [poin/menu] berdasarkan docs_fase_implementasi/fases/[nama_file_fase.md] dan docs_fase_implementasi/README.md.
Bekerja hanya di dalam direktori server/.
Kerjakan hanya Jobdesk In Scope (BE) dan jangan mengerjakan bagian Out of Scope (BE).
Pastikan koneksi PostgreSQL, route Express, controller, dan validasi berjalan baik.
Jalankan pengujian endpoint/server dan periksa Kriteria Penutupan Fase terkait.
```

### Tim Frontend
```plaintext
Bertindak sebagai tim frontend.
Kerjakan fase [fase, contoh: FASE_1_EDUKASI_FIQH.md] bagian [poin/menu] berdasarkan docs_fase_implementasi/fases/[nama_file_fase.md] dan docs_fase_implementasi/README.md.
Bekerja hanya di dalam direktori client/.
Kerjakan hanya Jobdesk In Scope (FE) dan jangan mengerjakan bagian Out of Scope (FE).
Gunakan komponen React, Vite, dan styling Tailwind CSS yang responsif.
Jalankan pemeriksaan build ('npm run build' / dev test) dan periksa Kriteria Penutupan Fase terkait.
```

### Tim Fullstack
```plaintext
Bertindak sebagai tim fullstack.
Kerjakan fase [fase, contoh: FASE_3_KALKULATOR_ZAKAT.md] bagian [poin/menu] berdasarkan docs_fase_implementasi/fases/[nama_file_fase.md] dan docs_fase_implementasi/README.md.
Implementasikan kebutuhan pada direktori client/ (React + Tailwind) dan server/ (Express + PostgreSQL).
Perhatikan catatan dependency serta sinkronisasi API Contract antara FE dan BE.
Kerjakan hanya Jobdesk In Scope (FE & BE) dan jangan mengerjakan bagian Out of Scope.
Jalankan pemeriksaan build client, tes server, dan pastikan seluruh Kriteria Penutupan Fase terpenuhi.
```

### Tim QA (Quality Assurance)
```plaintext
Bertindak sebagai tim QA.
Review hasil implementasi fase [fase, contoh: FASE_3_KALKULATOR_ZAKAT.md] bagian [poin/menu] berdasarkan docs_fase_implementasi/fases/[nama_file_fase.md] dan file panduan di docs_fase_implementasi/README.md.
Review hanya fitur yang masuk dalam batasan In Scope dan jangan mengubah kode atau dokumen secara langsung.
Periksa kesesuaian implementasi di folder client/ dan server/, alur data, responsivitas antarmuka, validasi input, akurasi kalkulasi syariat, dan Kriteria Penutupan Fase.
Jalankan pengujian server serta pemeriksaan build 'npm run build' di client.
Laporkan hasil dengan format:
- Status: [Lulus / Gagal]
- Tingkat Masalah: [Low / Medium / High / Critical]
- Lokasi File: [path file di client/ atau server/]
- Hasil Aktual: [apa yang terjadi saat ini]
- Hasil yang Seharusnya: [ekspektasi sesuai kriteria dokumen]
- Langkah Reproduksi: [langkah untuk memicu error/bug]
Jangan memperbaiki masalah kecuali diminta secara eksplisit.
```