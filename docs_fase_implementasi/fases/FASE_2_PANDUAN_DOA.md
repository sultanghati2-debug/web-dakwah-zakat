# FASE 2: Panduan Ibadah, Niat & Kumpulan Doa Zakat

* **Tujuan Fase:** Menyajikan panduan komprehensif alur penyaluran zakat yang syar'i, teks niat zakat lengkap (Arab, Latin, arti), adab berzakat, serta doa mustahik dan muzaki.
* **Dependency:** Fase 0 (Fondasi Project & Setup Layout).
* **Status Dependensi:** 🟢 Mandiri (Paralel 100%).

> ℹ️ **Catatan Kesiapan:** Menu ini mandiri secara logika. Frontend dan Backend dapat bekerja paralel 100%. Tim FE cukup menyiapkan komponen audio/teks nawaitu, sementara BE menyiapkan endpoint master doa dan panduan adab.

---

## 🎨 Frontend (React + Vite + Tailwind CSS)

### In Scope (FE)
- [ ] Menu Panduan Tata Cara Penyaluran Zakat (Stepper visual alur: Niat -> Hitung -> Salurkan -> Akad).
- [ ] Komponen Kartu Niat Zakat (Niat Zakat Fitrah diri sendiri, keluarga, Zakat Maal, Zakat Penghasilan).
- [ ] Komponen Kumpulan Doa Muzaki & Mustahik (Doa saat menyerahkan zakat & doa penerima zakat: *'Ajarakallahu fiima a'thaita...'*).
- [ ] Fitur Salin Teks (*Copy to clipboard*) untuk memudahkan jamaah menghafal/menggunakan doa.
- [ ] Integrasi komponen audio player sederhana (opsional: pelafalan doa) dengan status loading/play/pause.

### Out of Scope (FE)
- Fitur transfer online atau payment gateway (di luar cakupan platform dakwah informasi).
- Interaksi data ke modul kalkulator zakat.

---

## ⚙️ Backend (Node.js + Express + PostgreSQL)

### In Scope (BE)
- [ ] Model & Query PostgreSQL untuk tabel `panduan_doa` (`id`, `jenis`, `judul`, `teks_arab`, `teks_latin`, `arti`, `audio_url`, `adab_catatan`).
- [ ] Controller `PanduanDoaController` (`getAllPanduan`, `getDoaByJenis`, `getDetailPanduan`).
- [ ] Routing Express:
  - `GET /api/v1/panduan`
  - `GET /api/v1/panduan/doa`
  - `GET /api/v1/panduan/niat`
- [ ] Seeder data teks Arab nawaitu zakat fitrah, zakat harta, dan doa mustahik tervalidasi fiqh.
- [ ] Validasi schema request menggunakan `express-validator`.

### Out of Scope (BE)
- Upload file audio langsung (menggunakan URL static asset CDN/public folder).
- Logika hitung nominal zakat.

---

## 🏁 Kriteria Penutupan Fase (Definition of Done)
1. Seluruh kartu niat dan doa menampilkan teks Arab, Latin, dan arti yang mudah dibaca.
2. Tombol 'Salin Doa' berhasil menyalin teks ke clipboard dengan indikator toast visual.
3. Endpoint `GET /api/v1/panduan/doa` mengembalikan payload JSON valid sesuai API Contract.
4. Komponen UI sepenuhnya responsif pada resolusi 320px (mobile) hingga 1920px (desktop).
