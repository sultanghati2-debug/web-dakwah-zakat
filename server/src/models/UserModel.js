import pool from '../config/database.js';

const PUBLIC_FIELDS =
  'id, nama_lengkap, username, email, no_telepon, kota, bio, preferensi_zakat, role, created_at, updated_at';

export const UserModel = {
  async findByEmail(email) {
    const result = await pool.query(
      `SELECT ${PUBLIC_FIELDS}, password_hash
       FROM users
       WHERE LOWER(email) = LOWER($1)
       LIMIT 1`,
      [email]
    );
    return result.rows[0] || null;
  },

  async findById(id) {
    const result = await pool.query(
      `SELECT ${PUBLIC_FIELDS}
       FROM users
       WHERE id = $1
       LIMIT 1`,
      [id]
    );
    return result.rows[0] || null;
  },

  async findByIdWithPassword(id) {
    const result = await pool.query(
      `SELECT ${PUBLIC_FIELDS}, password_hash
       FROM users
       WHERE id = $1
       LIMIT 1`,
      [id]
    );
    return result.rows[0] || null;
  },

  async create({ nama_lengkap, username, email, password_hash, no_telepon = '', kota = '', bio = '', preferensi_zakat = 'penghasilan' }) {
    const result = await pool.query(
      `INSERT INTO users
        (nama_lengkap, username, email, password_hash, no_telepon, kota, bio, preferensi_zakat)
       VALUES ($1, $2, LOWER($3), $4, $5, $6, $7, $8)
       RETURNING ${PUBLIC_FIELDS}`,
      [nama_lengkap, username, email, password_hash, no_telepon, kota, bio, preferensi_zakat]
    );
    return result.rows[0];
  },

  async updateProfile(id, { nama_lengkap, username, no_telepon, kota, bio, preferensi_zakat }) {
    const result = await pool.query(
      `UPDATE users
       SET nama_lengkap = $2,
           username = $3,
           no_telepon = $4,
           kota = $5,
           bio = $6,
           preferensi_zakat = $7,
           updated_at = NOW()
       WHERE id = $1
       RETURNING ${PUBLIC_FIELDS}`,
      [id, nama_lengkap, username, no_telepon, kota, bio, preferensi_zakat]
    );
    return result.rows[0] || null;
  },

  async updatePassword(id, password_hash) {
    await pool.query(
      `UPDATE users
       SET password_hash = $2,
           updated_at = NOW()
       WHERE id = $1`,
      [id, password_hash]
    );
  },
};

export default UserModel;
