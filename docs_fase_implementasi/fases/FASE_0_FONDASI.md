# FASE 0: Fondasi Project & Setup Arsitektur

* **Tujuan Fase:** Menyiapkan environment kerja terpisah untuk Frontend (React + Vite + Tailwind CSS) dan Backend (Node.js + Express + PostgreSQL), standarisasi repository Git, linting, routing dasar, koneksi database pool, serta mendefinisikan API Contract standar (JSON Specification).
* **Dependency:** Tidak ada dependency eksternal. Baseline implementasi berdasarkan dokumen spesifikasi dan proposal.
* **Status Dependensi:** 🟢 Mandiri (Full Parallel)

---

## 🎨 Frontend (React + Vite + Tailwind CSS)

### In Scope (FE)
- [ ] Inisialisasi project React menggunakan build-tool Vite (`npm create vite@latest`).
- [ ] Instalasi dan konfigurasi Tailwind CSS, postcss, autoprefixer, dan plugin styling.
- [ ] Setup struktur folder modular: `/src/{assets, components, layouts, pages, services, hooks, utils, routes}`.
- [ ] Konfigurasi React Router DOM v6 untuk routing SPA (Single Page Application).
- [ ] Pembuatan base layouts (Navbar dakwah responsif, Footer islami, BaseContainer).
- [ ] Setup Axios client instance dengan konfigurasi `.env` (`VITE_API_BASE_URL`).
- [ ] Setup data mocking lokal (Mock Service Worker / mock data JSON) untuk memungkinkan pengembangan UI tanpa menunggu BE live.

### Out of Scope (FE)
- Implementasi form kalkulasi zakat.
- Penyajian data konten fiqh riil.
- Animasi kompleks dan interaktivitas tingkat lanjut.

---

## ⚙️ Backend (Node.js + Express + PostgreSQL)

### In Scope (BE)
- [ ] Inisialisasi project Node.js (`package.json`, ES Modules, `.gitignore`).
- [ ] Instalasi Express.js, `pg` (node-postgres), `dotenv`, `cors`, `helmet`, `morgan`, `express-validator`.
- [ ] Setup struktur folder clean architecture: `/src/{config, controllers, routes, models, services, middlewares, utils}`.
- [ ] Konfigurasi koneksi PostgreSQL Database Pool via `pg.Pool` dengan connection string `.env`.
- [ ] Skrip inisialisasi skema database (DDL SQL migration) untuk tabel dasar: `edukasi_zakat`, `panduan_doa`, `master_nisab`, `faq_zakat`.
- [ ] Setup global error handling middleware dan format response JSON terstandarisasi (`{ success: true, data: ..., message: ... }`).
- [ ] Konfigurasi CORS agar frontend localhost dapat mengakses API secara aman.

### Out of Scope (BE)
- Logika perhitungan zakat kompleks.
- Seeder konten lengkap.
- Deployment production cloud.

---

## 🏁 Kriteria Penutupan Fase (Definition of Done)
1. Project React Vite dapat di-run tanpa error (`npm run dev`) dan menampilkan layout dasar dengan styling Tailwind.
2. Server Node.js Express dapat dijalankan (`npm run dev`) dan merespon health check endpoint: `GET /api/v1/health` -> `200 OK`.
3. Koneksi PostgreSQL pool teruji sukses membaca dan mengeksekusi migration tabel dasar.
4. Dokumen kontrak API (spec JSON / OpenAPI format) disepakati oleh tim FE dan BE.
