# FASE 3: Engine Kalkulator Zakat Interaktif

* **Tujuan Fase:** Membangun sistem kalkulator zakat otomatis dengan logika syariat yang presisi, meliputi Zakat Penghasilan (Profesi), Zakat Maal (Tabungan/Emas/Aset), dan Zakat Fitrah.
* **Dependency:** Fase 0 (Baseline Project) & Kesepakatan Formula Standar BAZNAS/MUI.
* **Status Dependensi:** 🟡 Dependency Data Nisab (Formula & Harga Acuan).

---

### ⚠️ Catatan Dependency & Kesiapan Teknis
1. **Penyebab Dependency:** Perhitungan zakat maal dan profesi bergantung pada nisab emas (85 gram) serta harga beras (Zakat Fitrah: 2.5 kg / 3.5 liter). Perubahan harga komoditas menentukan status wajib zakat secara dinamis.
2. **Hal yang Perlu Disiapkan:**
   * **Database:** Buat tabel `master_nisab` di PostgreSQL dengan nilai default fallback (misal: Emas Rp 1.400.000/gr, Beras Rp 15.000/kg).
   * **Formula Standar:**
     * *Zakat Penghasilan:* `2.5% x Penghasilan Bulanan` (jika $\ge$ nisab 85 gr emas / 12 bulan).
     * *Zakat Maal:* `2.5% x Total Harta` (jika $\ge$ nisab 85 gr emas dan haul 1 tahun terpenuhi).
     * *Zakat Fitrah:* `Jumlah Jiwa x Harga Beras Standar (2.5 kg)`.

---

## 🎨 Frontend (React + Vite + Tailwind CSS)

### In Scope (FE)
- [ ] Tab Selector Kalkulator: Tab 1 (Zakat Penghasilan), Tab 2 (Zakat Maal), Tab 3 (Zakat Fitrah).
- [ ] Form Input Zakat Penghasilan: Gaji bulanan, penghasilan tambahan, pengeluaran kebutuhan pokok bulanan (opsional net).
- [ ] Form Input Zakat Maal: Saldo tabungan, nilai emas/perak, nilai properti komersial/investasi, hutang jatuh tempo.
- [ ] Form Input Zakat Fitrah: Jumlah anggota keluarga / tanggungan, pemilihan patokan harga beras per jiwa.
- [ ] Real-time Client-Side Computation: Feedback instan saat pengguna mengetik angka (indikator: 'Wajib Zakat' vs 'Belum Wajib Zakat' sesuai nisab).
- [ ] Card Rincian Hasil Perhitungan (Breakdown nominal zakat, nisab pembanding, dan tombol cetak/download ringkasan).
- [ ] Masking input mata uang Rupiah otomatis (format IDR).

### Out of Scope (FE)
- Penyimpanan riwayat kalkulasi pengguna ke database (kalkulator bersifat privasi penuh / client-accessible).
- Payment gateway mutasi rekening bank.

---

## ⚙️ Backend (Node.js + Express + PostgreSQL)

### In Scope (BE)
- [ ] Tabel PostgreSQL `master_nisab` (`id`, `komoditas`, `satuan`, `nilai_satuan`, `harga_pasar`, `updated_at`).
- [ ] Service Engine `ZakatCalculatorService` dengan fungsi murni (*pure functions*) matematis:
  - `calculateZakatPenghasilan(pendapatan, pengeluaran, hargaEmas)`
  - `calculateZakatMaal(aset, hutang, haulTerpenuhi, hargaEmas)`
  - `calculateZakatFitrah(jumlahJiwa, hargaBeras)`
- [ ] Controller `ZakatCalculatorController` untuk endpoint kalkulasi server-side & cek status nisab.
- [ ] Routing Express:
  - `GET /api/v1/kalkulator/nisab` (Mendapatkan harga acuan emas & beras saat ini)
  - `POST /api/v1/kalkulator/hitung` (Kalkulasi tervalidasi via backend)
- [ ] Unit testing algoritma kalkulasi untuk menguji batas nisab (*edge-cases* angka tepat di batas nisab, di bawah nisab, dan di atas nisab).

### Out of Scope (BE)
- Integrasi Webhook pembayaran otomatis.
- Otentikasi multi-tenant.

---

## 🏁 Kriteria Penutupan Fase (Definition of Done)
1. Perhitungan zakat penghasilan, maal, dan fitrah menghasilkan angka presisi sesuai formula BAZNAS.
2. Status 'Wajib Zakat' / 'Belum Wajib' muncul secara akurat berdasarkan nisab 85 gram emas.
3. Unit test backend pada fungsi kalkulasi lulus 100% tanpa bug floating-point (menggunakan pembulatan integer).
4. Masking input IDR di frontend bekerja mulus tanpa glitch pada tombol backspace atau copy-paste.
