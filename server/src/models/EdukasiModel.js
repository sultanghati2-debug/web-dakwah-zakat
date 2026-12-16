import pool from '../config/database.js';

export const EdukasiModel = {
  async findAll({ kategori } = {}) {
    if (kategori && kategori !== 'semua') {
      const result = await pool.query(
        `SELECT id, slug, judul, kategori, isi_dalil_arab, dalil_latin, terjemahan, deskripsi, sumber_rujukan, urutan_tampil, created_at, updated_at
         FROM edukasi_zakat
         WHERE LOWER(kategori) = LOWER($1)
         ORDER BY urutan_tampil ASC, id ASC`,
        [kategori]
      );
      return result.rows;
    }

    const result = await pool.query(
      `SELECT id, slug, judul, kategori, isi_dalil_arab, dalil_latin, terjemahan, deskripsi, sumber_rujukan, urutan_tampil, created_at, updated_at
       FROM edukasi_zakat
       WHERE LOWER(kategori) <> 'mustahik'
       ORDER BY urutan_tampil ASC, id ASC`
    );
    return result.rows;
  },

  async findBySlug(slug) {
    const result = await pool.query(
      `SELECT id, slug, judul, kategori, isi_dalil_arab, dalil_latin, terjemahan, deskripsi, sumber_rujukan, urutan_tampil, created_at, updated_at
       FROM edukasi_zakat
       WHERE slug = $1
       LIMIT 1`,
      [slug]
    );
    return result.rows[0] || null;
  },

  async findMustahikList() {
    const result = await pool.query(
      `SELECT id, slug, judul, kategori, isi_dalil_arab, dalil_latin, terjemahan, deskripsi, sumber_rujukan, urutan_tampil, created_at, updated_at
       FROM edukasi_zakat
       WHERE LOWER(kategori) = 'mustahik'
       ORDER BY urutan_tampil ASC, id ASC`
    );
    return result.rows;
  },
};

export default EdukasiModel;
