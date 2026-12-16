-- Fase 0 - 4: Skema Database Utama Web Dakwah Digital & Kalkulator Zakat

CREATE TABLE IF NOT EXISTS edukasi_zakat (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  judul VARCHAR(255) NOT NULL,
  kategori VARCHAR(100) NOT NULL DEFAULT 'umum',
  isi_dalil_arab TEXT,
  dalil_latin TEXT,
  terjemahan TEXT,
  deskripsi TEXT NOT NULL,
  sumber_rujukan VARCHAR(255),
  urutan_tampil INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS panduan_doa (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  jenis VARCHAR(50) NOT NULL,
  sub_jenis VARCHAR(100),
  judul VARCHAR(255) NOT NULL,
  teks_arab TEXT,
  teks_latin TEXT,
  arti TEXT,
  audio_url VARCHAR(500),
  adab_catatan TEXT,
  urutan_tampil INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS master_nisab (
  id SERIAL PRIMARY KEY,
  komoditas VARCHAR(100) UNIQUE NOT NULL,
  satuan VARCHAR(50) NOT NULL,
  nilai_satuan NUMERIC(10, 2) NOT NULL CHECK (nilai_satuan > 0),
  harga_pasar NUMERIC(18, 2) NOT NULL CHECK (harga_pasar >= 0),
  sumber_acuan VARCHAR(255) DEFAULT 'Standar BAZNAS RI',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS faq_zakat (
  id SERIAL PRIMARY KEY,
  kategori VARCHAR(100) NOT NULL,
  pertanyaan TEXT NOT NULL,
  jawaban TEXT NOT NULL,
  rujukan_dalil VARCHAR(255),
  urutan_tampil INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
