import pool from '../config/database.js';

export const FaqModel = {
  async findAll({ kategori } = {}) {
    if (kategori && kategori.toLowerCase() !== 'semua') {
      const result = await pool.query(
        `SELECT id, kategori, pertanyaan, jawaban, rujukan_dalil, urutan_tampil, created_at, updated_at
         FROM faq_zakat
         WHERE LOWER(kategori) = LOWER($1)
         ORDER BY urutan_tampil ASC, id ASC`,
        [kategori]
      );
      return result.rows;
    }

    const result = await pool.query(
      `SELECT id, kategori, pertanyaan, jawaban, rujukan_dalil, urutan_tampil, created_at, updated_at
       FROM faq_zakat
       ORDER BY urutan_tampil ASC, id ASC`
    );
    return result.rows;
  },

  async search(queryText, kategori) {
    const cleanQuery = (queryText || '').trim();
    if (!cleanQuery) {
      return this.findAll({ kategori });
    }

    const likePattern = `%${cleanQuery}%`;

    if (kategori && kategori.toLowerCase() !== 'semua') {
      const result = await pool.query(
        `SELECT id, kategori, pertanyaan, jawaban, rujukan_dalil, urutan_tampil, created_at, updated_at
         FROM faq_zakat
         WHERE LOWER(kategori) = LOWER($2)
           AND (
             pertanyaan ILIKE $1
             OR jawaban ILIKE $1
             OR COALESCE(rujukan_dalil, '') ILIKE $1
             OR to_tsvector('simple', coalesce(pertanyaan, '') || ' ' || coalesce(jawaban, '') || ' ' || coalesce(rujukan_dalil, ''))
                @@ plainto_tsquery('simple', $3)
           )
         ORDER BY urutan_tampil ASC, id ASC`,
        [likePattern, kategori, cleanQuery]
      );
      return result.rows;
    }

    const result = await pool.query(
      `SELECT id, kategori, pertanyaan, jawaban, rujukan_dalil, urutan_tampil, created_at, updated_at
       FROM faq_zakat
       WHERE
         pertanyaan ILIKE $1
         OR jawaban ILIKE $1
         OR kategori ILIKE $1
         OR COALESCE(rujukan_dalil, '') ILIKE $1
         OR to_tsvector('simple', coalesce(pertanyaan, '') || ' ' || coalesce(jawaban, '') || ' ' || coalesce(rujukan_dalil, ''))
            @@ plainto_tsquery('simple', $2)
       ORDER BY urutan_tampil ASC, id ASC`,
      [likePattern, cleanQuery]
    );
    return result.rows;
  },

  async getCategories() {
    const result = await pool.query(
      `SELECT kategori, COUNT(*)::int AS jumlah
       FROM faq_zakat
       GROUP BY kategori
       ORDER BY MIN(urutan_tampil) ASC, kategori ASC`
    );
    return result.rows;
  },
};

export default FaqModel;
