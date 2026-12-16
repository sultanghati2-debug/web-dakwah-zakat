-- Fase 0-5: Penyelarasan Kolom Skema & Database Indexing PostgreSQL

-- 1. Penyelarasan tabel edukasi_zakat (aman jika migrasi Fase 0 sebelumnya sudah dijalankan)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'edukasi_zakat' AND column_name = 'title'
  ) THEN
    ALTER TABLE edukasi_zakat RENAME COLUMN title TO judul;
  END IF;
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'edukasi_zakat' AND column_name = 'content'
  ) THEN
    ALTER TABLE edukasi_zakat RENAME COLUMN content TO deskripsi;
  END IF;
END $$;

ALTER TABLE edukasi_zakat
  ADD COLUMN IF NOT EXISTS kategori VARCHAR(100) NOT NULL DEFAULT 'umum',
  ADD COLUMN IF NOT EXISTS isi_dalil_arab TEXT,
  ADD COLUMN IF NOT EXISTS dalil_latin TEXT,
  ADD COLUMN IF NOT EXISTS terjemahan TEXT,
  ADD COLUMN IF NOT EXISTS sumber_rujukan VARCHAR(255),
  ADD COLUMN IF NOT EXISTS urutan_tampil INTEGER NOT NULL DEFAULT 0;

-- 2. Penyelarasan tabel panduan_doa
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'panduan_doa' AND column_name = 'title'
  ) THEN
    ALTER TABLE panduan_doa RENAME COLUMN title TO judul;
  END IF;
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'panduan_doa' AND column_name = 'arabic'
  ) THEN
    ALTER TABLE panduan_doa RENAME COLUMN arabic TO teks_arab;
  END IF;
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'panduan_doa' AND column_name = 'transliteration'
  ) THEN
    ALTER TABLE panduan_doa RENAME COLUMN transliteration TO teks_latin;
  END IF;
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'panduan_doa' AND column_name = 'translation'
  ) THEN
    ALTER TABLE panduan_doa RENAME COLUMN translation TO arti;
  END IF;
END $$;

ALTER TABLE panduan_doa
  ADD COLUMN IF NOT EXISTS slug VARCHAR(255),
  ADD COLUMN IF NOT EXISTS jenis VARCHAR(50) NOT NULL DEFAULT 'doa',
  ADD COLUMN IF NOT EXISTS sub_jenis VARCHAR(100),
  ADD COLUMN IF NOT EXISTS audio_url VARCHAR(500),
  ADD COLUMN IF NOT EXISTS adab_catatan TEXT,
  ADD COLUMN IF NOT EXISTS urutan_tampil INTEGER NOT NULL DEFAULT 0;

-- 3. Penyelarasan tabel master_nisab
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'master_nisab' AND column_name = 'commodity'
  ) THEN
    ALTER TABLE master_nisab RENAME COLUMN commodity TO komoditas;
  END IF;
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'master_nisab' AND column_name = 'gold_price_per_gram'
  ) THEN
    ALTER TABLE master_nisab RENAME COLUMN gold_price_per_gram TO harga_pasar;
  END IF;
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'master_nisab' AND column_name = 'nisab_grams'
  ) THEN
    ALTER TABLE master_nisab RENAME COLUMN nisab_grams TO nilai_satuan;
  END IF;
END $$;

ALTER TABLE master_nisab
  ADD COLUMN IF NOT EXISTS satuan VARCHAR(50) NOT NULL DEFAULT 'gram',
  ADD COLUMN IF NOT EXISTS sumber_acuan VARCHAR(255) DEFAULT 'Standar BAZNAS RI';

-- 4. Penyelarasan tabel faq_zakat
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'faq_zakat' AND column_name = 'category'
  ) THEN
    ALTER TABLE faq_zakat RENAME COLUMN category TO kategori;
  END IF;
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'faq_zakat' AND column_name = 'question'
  ) THEN
    ALTER TABLE faq_zakat RENAME COLUMN question TO pertanyaan;
  END IF;
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'faq_zakat' AND column_name = 'answer'
  ) THEN
    ALTER TABLE faq_zakat RENAME COLUMN answer TO jawaban;
  END IF;
END $$;

ALTER TABLE faq_zakat
  ADD COLUMN IF NOT EXISTS rujukan_dalil VARCHAR(255),
  ADD COLUMN IF NOT EXISTS urutan_tampil INTEGER NOT NULL DEFAULT 0;

-- 5. Fase 5: Database Indexing pada kolom slug, kategori, dan created_at + Full-Text Search
CREATE INDEX IF NOT EXISTS idx_edukasi_zakat_slug ON edukasi_zakat (slug);
CREATE INDEX IF NOT EXISTS idx_edukasi_zakat_kategori ON edukasi_zakat (kategori);
CREATE INDEX IF NOT EXISTS idx_edukasi_zakat_created_at ON edukasi_zakat (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_panduan_doa_slug ON panduan_doa (slug);
CREATE INDEX IF NOT EXISTS idx_panduan_doa_jenis ON panduan_doa (jenis);
CREATE INDEX IF NOT EXISTS idx_panduan_doa_created_at ON panduan_doa (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_master_nisab_komoditas ON master_nisab (komoditas);
CREATE INDEX IF NOT EXISTS idx_master_nisab_updated_at ON master_nisab (updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_faq_zakat_kategori ON faq_zakat (kategori);
CREATE INDEX IF NOT EXISTS idx_faq_zakat_created_at ON faq_zakat (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_faq_zakat_fts ON faq_zakat
  USING GIN (
    to_tsvector(
      'simple',
      coalesce(pertanyaan, '') || ' ' || coalesce(jawaban, '') || ' ' || coalesce(rujukan_dalil, '')
    )
  );
