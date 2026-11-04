# FASE 5: Integrasi End-to-End, QA, Optimasi & Rilis

* **Tujuan Fase:** Menyatukan seluruh modul Frontend dan Backend yang dikerjakan secara paralel, melakukan audit kalkulasi zakat dengan konsultan fiqh/dosen pembimbing, optimasi performa web, dan deployment ke cloud hosting.
* **Dependency:** Fase 1, Fase 2, Fase 3, dan Fase 4 selesai dikerjakan.
* **Status Dependensi:** 🔴 Full Integration Dependency.

---

### ⚠️ Catatan Dependency & Kesiapan Teknis
1. **Penyebab Dependency:** Fase ini tidak dapat diselesaikan jika salah satu menu di fase sebelumnya belum tervalidasi atau kontrak data API tidak sinkron.
2. **Hal yang Perlu Disiapkan:**
   * Dokumentasi lengkap endpoint API di Swagger / Postman Collection.
   * Database PostgreSQL hosting aktif (misal: Supabase, Neon, atau Railway PostgreSQL).
   * Cloud server untuk backend Node.js (misal: Railway, Render, atau VPS) dan frontend React (Vercel atau Netlify).
   * Konfigurasi Environment Variables production (`DATABASE_URL`, `CORS_ORIGIN`, `PORT`, `VITE_API_URL`).

---

## 🎨 Frontend (React + Vite + Tailwind CSS)

### In Scope (FE)
- [ ] Audit konektivitas seluruh halaman ke backend live (menonaktifkan mock server).
- [ ] Responsive Design Testing di multi-device (iPhone, Android, iPad, Laptop, Ultra-wide).
- [ ] Cross-Browser Testing (Chrome, Firefox, Safari, Edge).
- [ ] Optimasi bundle Vite: Code splitting, lazy loading komponen route, image optimization.
- [ ] Penyusunan file konfigurasi build & deploy Vercel/Netlify.

### Out of Scope (FE)
- Penambahan modul/fitur bisnis baru di luar scope proposal.

---

## ⚙️ Backend (Node.js + Express + PostgreSQL)

### In Scope (BE)
- [ ] Stress testing dan performance profiling API Express.
- [ ] Konfigurasi rate limiting (`express-rate-limit`) untuk mencegah DDoS atau scraping liar.
- [ ] Database indexing pada kolom `slug`, `kategori`, dan `created_at` di PostgreSQL.
- [ ] Penyusunan Dockerfile / buildpack configuration untuk deployment Backend.
- [ ] Pengujian keamanan OWASP API dasar (CORS validation, SQL Injection prevention via parameterized queries, XSS sanitization).

### Out of Scope (BE)
- Multi-region database replication.

---

## 🏁 Kriteria Penutupan Fase (Definition of Done)
1. Seluruh menu (Beranda, Edukasi, Panduan & Doa, Kalkulator, FAQ) berjalan 100% terintegrasi tanpa error console.
2. Hasil perhitungan kalkulator zakat terverifikasi akurat 100% terhadap benchmark manual.
3. Skor Google Lighthouse: Performance > 85, Accessibility > 90, Best Practices > 90, SEO > 90.
4. Aplikasi live online dan dapat diakses publik via domain/subdomain produksi.
