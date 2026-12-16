-- Skema Tabel Pengguna & Profil Dasar

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  nama_lengkap VARCHAR(150) NOT NULL,
  username VARCHAR(80),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  no_telepon VARCHAR(30) DEFAULT '',
  kota VARCHAR(100) DEFAULT '',
  bio TEXT DEFAULT '',
  preferensi_zakat VARCHAR(50) NOT NULL DEFAULT 'penghasilan',
  role VARCHAR(30) NOT NULL DEFAULT 'User',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users (created_at DESC);
