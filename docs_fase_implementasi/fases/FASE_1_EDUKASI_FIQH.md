# FASE 1: Katalog Edukasi & Dakwah Fiqh (Menu Beranda & Ensiklopedia)

* **Tujuan Fase:** Membangun modul publikasi edukasi fiqh zakat yang mencakup pengertian, hukum syariat, syarat wajib, mustahik (8 asnaf), dan dalil Al-Qur'an/Hadits shahih secara terstruktur.
* **Dependency:** Fase 0 (Fondasi Project & Setup Layout).
* **Status Dependensi:** 🟢 Mandiri (Read-Only Content).

> ℹ️ **Catatan Kesiapan:** Menu ini sepenuhnya mandiri (independent). Tidak memiliki dependensi data terhadap kalkulator zakat maupun autentikasi pengguna. Frontend dapat langsung di-slice menggunakan layout Fase 0 dan mock JSON.

---

## 🎨 Frontend (React + Vite + Tailwind CSS)

### In Scope (FE)
- [ ] Halaman Beranda (Hero section syiar dakwah, value proposition, quick-access cards ke kalkulator dan panduan).
- [ ] Menu Ensiklopedia Edukasi Fiqh (Pengertian zakat, hukum syariat, rukun zakat, hikmah zakat).
- [ ] Komponen Card 8 Golongan Mustahik (Fakir, Miskin, Amil, Mualaf, Riqab, Gharimin, Fisabilillah, Ibnu Sabil) dengan iconography islami elegan.
- [ ] Komponen Tampilan Dalil (Tipografi khusus teks Arab naskh, transliterasi Latin, dan terjemahan resmi Kemenag).
- [ ] State management lokal dan integrasi Axios service edukasi (`GET /api/v1/edukasi`).

### Out of Scope (FE)
- Interaktivitas kalkulator zakat.
- CMS Admin pengelolaan artikel edukasi (pada tahap ini fokus ke penyajian publik).

---

## ⚙️ Backend (Node.js + Express + PostgreSQL)

### In Scope (BE)
- [ ] Model & Query PostgreSQL untuk tabel `edukasi_zakat` (`id`, `slug`, `judul`, `kategori`, `isi_dalil_arab`, `dalil_latin`, `terjemahan`, `deskripsi`, `sumber_rujukan`).
- [ ] Controller `EdukasiZakatController` (`getAllEdukasi`, `getEdukasiBySlug`, `getMustahikList`).
- [ ] Routing Express:
  - `GET /api/v1/edukasi`
  - `GET /api/v1/edukasi/:slug`
  - `GET /api/v1/edukasi/mustahik`
- [ ] Database seeder data dalil shahih (Surah At-Taubah: 60, Surah Al-Baqarah: 43, Hadits Riwayat Bukhari-Muslim).
- [ ] Caching in-memory sederhana untuk endpoint konten edukasi yang bersifat read-mostly.

### Out of Scope (BE)
- API perhitungan zakat.
- Endpoint autentikasi admin.

---

## 🏁 Kriteria Penutupan Fase (Definition of Done)
1. Halaman Beranda dan Ensiklopedia Edukasi tampil responsif di perangkat mobile dan desktop.
2. Data dalil Al-Qur'an dan Hadits tersaji dengan teks Arab yang proporsional dan terjemahan akurat.
3. Endpoint API edukasi lolos uji coba Postman dengan response time < 100ms.
4. Integrasi FE ke BE atau FE dengan mock data berjalan mulus tanpa runtime crash.
