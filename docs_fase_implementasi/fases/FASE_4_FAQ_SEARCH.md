# FASE 4: FAQ Interaktif, Rujukan Fiqh & Fitur Pencarian

* **Tujuan Fase:** Menyajikan tanya jawab seputar problematika zakat kontemporer (seperti zakat crypto, zakat saham, hutang KPR) dan daftar referensi rujukan kitab fiqh serta regulasi pemerintah.
* **Dependency:** Fase 0 (Baseline Project & Layout).
* **Status Dependensi:** 🟢 Mandiri (Independent Search & Q&A).

> ℹ️ **Catatan Kesiapan:** Menu ini mandiri (independent). FE dapat membangun komponen Accordion & Search bar dengan filter client-side atau mock data. BE membangun endpoint pencarian teks terstruktur.

---

## 🎨 Frontend (React + Vite + Tailwind CSS)

### In Scope (FE)
- [ ] Menu FAQ Zakat Kontemporer dengan komponen Accordion yang dapat dibuka-tutup dengan animasi transisi Tailwind yang halus.
- [ ] Kategori Filter FAQ (Zakat Profesi, Harta Simpanan, Bisnis Modern, Mustahik).
- [ ] Live Search Bar di frontend untuk memfilter pertanyaan berdasarkan kata kunci secara instan.
- [ ] Halaman Rujukan Fiqh & Regulasi (Daftar kitab muktamad: Fiqh Sunnah, Fathul Qarib, Fatwa MUI, UU Zakat No. 23/2011).
- [ ] Empty State yang informatif jika pencarian FAQ tidak menemukan hasil.

### Out of Scope (FE)
- Form submit pertanyaan interaktif pengguna (forum Q&A publik).
- Chatbot AI otomatis (fokus pada kurasi tanya jawab terverifikasi).

---

## ⚙️ Backend (Node.js + Express + PostgreSQL)

### In Scope (BE)
- [ ] Model & Tabel PostgreSQL `faq_zakat` (`id`, `kategori`, `pertanyaan`, `jawaban`, `rujukan_dalil`, `urutan_tampil`).
- [ ] Controller `FAQController` (`getFAQList`, `searchFAQ`, `getKategoriFAQ`).
- [ ] Routing Express:
  - `GET /api/v1/faq`
  - `GET /api/v1/faq/search?q=...`
  - `GET /api/v1/faq/kategori`
- [ ] Implementasi query pencarian PostgreSQL (menggunakan `ILIKE` atau Full-Text Search tsvector pada kolom pertanyaan dan jawaban).
- [ ] Seeder data 20+ pertanyaan umum zakat modern beserta jawaban berbasis fatwa MUI.

### Out of Scope (BE)
- Admin approval workflow untuk pertanyaan baru.

---

## 🏁 Kriteria Penutupan Fase (Definition of Done)
1. Accordion FAQ dapat dibuka-tutup dengan lancar dan hanya satu atau multi item aktif sesuai konfigurasi.
2. Fitur pencarian merespon input pengguna secara instan (debounced search).
3. Query backend PostgreSQL mampu menyaring hasil pencarian secara akurat dan case-insensitive.
4. Tampilan daftar rujukan kitab fiqh tersusun rapi dengan tautan atau nomor rujukan jelas.
