import pool from '../config/database.js';

export const PanduanDoaModel = {
  async findAll({ jenis } = {}) {
    if (jenis) {
      const result = await pool.query(
        `SELECT id, slug, jenis, sub_jenis, judul, teks_arab, teks_latin, arti, audio_url, adab_catatan, urutan_tampil, created_at, updated_at
         FROM panduan_doa
         WHERE LOWER(jenis) = LOWER($1)
         ORDER BY urutan_tampil ASC, id ASC`,
        [jenis]
      );
      return result.rows;
    }

    const result = await pool.query(
      `SELECT id, slug, jenis, sub_jenis, judul, teks_arab, teks_latin, arti, audio_url, adab_catatan, urutan_tampil, created_at, updated_at
       FROM panduan_doa
       ORDER BY
         CASE jenis
           WHEN 'tata_cara' THEN 1
           WHEN 'niat' THEN 2
           WHEN 'doa' THEN 3
           ELSE 4
         END,
         urutan_tampil ASC,
         id ASC`
    );
    return result.rows;
  },

  async findByJenis(jenis) {
    const result = await pool.query(
      `SELECT id, slug, jenis, sub_jenis, judul, teks_arab, teks_latin, arti, audio_url, adab_catatan, urutan_tampil, created_at, updated_at
       FROM panduan_doa
       WHERE LOWER(jenis) = LOWER($1)
       ORDER BY urutan_tampil ASC, id ASC`,
      [jenis]
    );
    return result.rows;
  },

  async findById(id) {
    const result = await pool.query(
      `SELECT id, slug, jenis, sub_jenis, judul, teks_arab, teks_latin, arti, audio_url, adab_catatan, urutan_tampil, created_at, updated_at
       FROM panduan_doa
       WHERE id = $1
       LIMIT 1`,
      [id]
    );
    return result.rows[0] || null;
  },
};

export default PanduanDoaModel;
