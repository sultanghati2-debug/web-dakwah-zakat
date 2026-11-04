# Rencana Fase Implementasi Web Dakwah & Kalkulator Zakat

Dokumen Rekayasa Implementasi Paralel Frontend (React + Vite + Tailwind) & Backend (Node.js + Express + PostgreSQL).

---

## 📌 Metadata & Prinsip Arsitektur

* **Fungsi Dokumen:** Mengendalikan scope implementasi per fase, arsitektur teknis modular, dan pemisahan independen Frontend & Backend.
* **Technology Stack:**
  * **Frontend:** React.js + Vite + Tailwind CSS
  * **Backend:** Node.js + Express.js
  * **Database:** PostgreSQL
* **Prinsip Arsitektur:** Micro-contract API, RESTful JSON contract, Mock Service Worker (MSW) / Postman Mocking, decoupling state.

---

## 📖 Cara Menggunakan Dokumen & Aturan Eksekusi Paralel

1. **Pengendalian Scope:** Dokumen ini mengatur batasan pengerjaan (*In Scope* & *Out of Scope*) per fase dan per menu, memisahkan modul Frontend dan Backend secara terisolasi.
2. **Eksekusi Tanpa Dependency (Paralel):** Tim Frontend dan Backend dapat bekerja secara simultan (paralel). Setiap menu dirancang mandiri menggunakan API Contract (OpenAPI/Swagger spec atau mock JSON) sehingga FE tidak perlu menunggu endpoint BE selesai live.
3. **Penanganan Dependency:** Apabila suatu menu memiliki ketergantungan (*dependency*) fungsional atau data terhadap modul/fase lain, catatan dependency dicantumkan secara eksplisit pada fase terkait lengkap dengan prasyarat yang harus disiapkan.
4. **Kriteria Penutupan:** Setiap fase memiliki kriteria terukur yang wajib divalidasi (unit test, linting, integrasi endpoint, dan responsive test) sebelum berpindah ke fase berikutnya.

---

## 🗺️ Ringkasan Fase Implementasi

| Fase | Nama Fase | File Spesifikasi | Dependency | Karakteristik Paralel |
| :--- | :--- | :--- | :--- | :--- |
| **0** | Fondasi Project & Setup Arsitektur | [`fases/FASE_0_FONDASI.md`](./fases/FASE_0_FONDASI.md) | Tidak ada | FE & BE full paralel; menyepakati schema data & API Contract. |
| **1** | Katalog Edukasi & Dakwah Fiqh | [`fases/FASE_1_EDUKASI_FIQH.md`](./fases/FASE_1_EDUKASI_FIQH.md) | Fase 0 | Menu mandiri (read-only). FE pakai mock JSON; BE selesaikan CRUD. |
| **2** | Panduan Ibadah, Niat & Kumpulan Doa | [`fases/FASE_2_PANDUAN_DOA.md`](./fases/FASE_2_PANDUAN_DOA.md) | Fase 0 | Menu mandiri; audio player FE & BE API berjalan beriringan. |
| **3** | Engine Kalkulator Zakat Interaktif | [`fases/FASE_3_KALKULATOR_ZAKAT.md`](./fases/FASE_3_KALKULATOR_ZAKAT.md) | Fase 0 & Rumus Standar | FE fokus form client validation; BE engine kalkulasi presisi & nisab. |
| **4** | FAQ Interaktif, Rujukan & Search | [`fases/FASE_4_FAQ_SEARCH.md`](./fases/FASE_4_FAQ_SEARCH.md) | Fase 0 | Menu mandiri; FE accordion/search & BE endpoint query search paralel. |
| **5** | Integrasi End-to-End, QA & Deployment | [`fases/FASE_5_INTEGRASI_DEPLOYMENT.md`](./fases/FASE_5_INTEGRASI_DEPLOYMENT.md) | Fase 1 - 4 | Tahap sinkronisasi penuh (Full Integration & Cloud Staging). |
