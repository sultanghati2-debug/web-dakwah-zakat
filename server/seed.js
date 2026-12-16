import 'dotenv/config';
import pool from './src/config/database.js';
import { hashPassword } from './src/utils/auth.js';
import {
  edukasiZakatData,
  panduanDoaData,
  masterNisabData,
  faqZakatData,
} from './src/data/seedData.js';

async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Seed edukasi_zakat (Fase 1)
    for (const item of edukasiZakatData) {
      await client.query(
        `INSERT INTO edukasi_zakat
          (slug, judul, kategori, isi_dalil_arab, dalil_latin, terjemahan, deskripsi, sumber_rujukan, urutan_tampil, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
         ON CONFLICT (slug) DO UPDATE SET
          judul = EXCLUDED.judul,
          kategori = EXCLUDED.kategori,
          isi_dalil_arab = EXCLUDED.isi_dalil_arab,
          dalil_latin = EXCLUDED.dalil_latin,
          terjemahan = EXCLUDED.terjemahan,
          deskripsi = EXCLUDED.deskripsi,
          sumber_rujukan = EXCLUDED.sumber_rujukan,
          urutan_tampil = EXCLUDED.urutan_tampil,
          updated_at = NOW()`,
        [
          item.slug,
          item.judul,
          item.kategori,
          item.isi_dalil_arab,
          item.dalil_latin,
          item.terjemahan,
          item.deskripsi,
          item.sumber_rujukan,
          item.urutan_tampil,
        ]
      );
    }

    // 2. Seed panduan_doa (Fase 2)
    for (const item of panduanDoaData) {
      await client.query(
        `INSERT INTO panduan_doa
          (slug, jenis, sub_jenis, judul, teks_arab, teks_latin, arti, audio_url, adab_catatan, urutan_tampil, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW())
         ON CONFLICT (slug) DO UPDATE SET
          jenis = EXCLUDED.jenis,
          sub_jenis = EXCLUDED.sub_jenis,
          judul = EXCLUDED.judul,
          teks_arab = EXCLUDED.teks_arab,
          teks_latin = EXCLUDED.teks_latin,
          arti = EXCLUDED.arti,
          audio_url = EXCLUDED.audio_url,
          adab_catatan = EXCLUDED.adab_catatan,
          urutan_tampil = EXCLUDED.urutan_tampil,
          updated_at = NOW()`,
        [
          item.slug,
          item.jenis,
          item.sub_jenis,
          item.judul,
          item.teks_arab,
          item.teks_latin,
          item.arti,
          item.audio_url,
          item.adab_catatan,
          item.urutan_tampil,
        ]
      );
    }

    // 3. Seed master_nisab (Fase 3)
    for (const item of masterNisabData) {
      await client.query(
        `INSERT INTO master_nisab
          (komoditas, satuan, nilai_satuan, harga_pasar, sumber_acuan, updated_at)
         VALUES ($1, $2, $3, $4, $5, NOW())
         ON CONFLICT (komoditas) DO UPDATE SET
          satuan = EXCLUDED.satuan,
          nilai_satuan = EXCLUDED.nilai_satuan,
          harga_pasar = EXCLUDED.harga_pasar,
          sumber_acuan = EXCLUDED.sumber_acuan,
          updated_at = NOW()`,
        [
          item.komoditas,
          item.satuan,
          item.nilai_satuan,
          item.harga_pasar,
          item.sumber_acuan,
        ]
      );
    }

    // 4. Seed faq_zakat (Fase 4) — idempotent reset & insert to prevent duplicates
    await client.query('DELETE FROM faq_zakat');
    for (const item of faqZakatData) {
      await client.query(
        `INSERT INTO faq_zakat
          (kategori, pertanyaan, jawaban, rujukan_dalil, urutan_tampil)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          item.kategori,
          item.pertanyaan,
          item.jawaban,
          item.rujukan_dalil,
          item.urutan_tampil,
        ]
      );
    }

    // 5. Seed demo user untuk pengujian Profil & Logout (idempotent)
    await client.query(
      `INSERT INTO users
        (nama_lengkap, username, email, password_hash, no_telepon, kota, bio, preferensi_zakat, role)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (email) DO NOTHING`,
      [
        'Nur Fazriah Azzahra',
        'Zahra',
        'zahra@sakinahzakat.id',
        hashPassword('Password123!'),
        '0812-3456-7890',
        'Jakarta Selatan',
        'Muzaki aktif yang rutin menunaikan zakat penghasilan bulanan.',
        'penghasilan',
        'User',
      ]
    );

    await client.query('COMMIT');
    console.log(
      `Seeding selesai: ${edukasiZakatData.length} edukasi/mustahik, ${panduanDoaData.length} panduan/niat/doa, ${masterNisabData.length} master nisab, ${faqZakatData.length} FAQ zakat, + 1 akun demo.`
    );
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Seeding gagal:', error.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
