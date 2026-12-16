import pool from '../config/database.js';
import {
  DEFAULT_HARGA_BERAS,
  DEFAULT_HARGA_EMAS,
  FITRAH_BERAS_KG,
  NISAB_EMAS_GRAM,
} from '../services/ZakatCalculatorService.js';

const FALLBACK_ROWS = [
  {
    id: 1,
    komoditas: 'emas',
    satuan: 'gram',
    nilai_satuan: NISAB_EMAS_GRAM,
    harga_pasar: DEFAULT_HARGA_EMAS,
    sumber_acuan: 'Fallback Standar BAZNAS RI (85 gram emas murni 24K)',
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    komoditas: 'beras',
    satuan: 'kg',
    nilai_satuan: FITRAH_BERAS_KG,
    harga_pasar: DEFAULT_HARGA_BERAS,
    sumber_acuan: 'Fallback Standar BAZNAS RI (2,5 kg beras konsumsi)',
    updated_at: new Date().toISOString(),
  },
];

export const NisabModel = {
  async findAll() {
    try {
      const result = await pool.query(
        `SELECT id, komoditas, satuan, nilai_satuan, harga_pasar, sumber_acuan, updated_at
         FROM master_nisab
         ORDER BY id ASC`
      );
      if (result.rows.length > 0) {
        return {
          rows: result.rows.map((row) => ({
            ...row,
            nilai_satuan: Number(row.nilai_satuan),
            harga_pasar: Number(row.harga_pasar),
          })),
          source: 'database',
        };
      }
      return { rows: FALLBACK_ROWS, source: 'fallback' };
    } catch {
      return { rows: FALLBACK_ROWS, source: 'fallback' };
    }
  },

  async getAcuanHarga() {
    const { rows, source } = await this.findAll();
    const emas = rows.find((item) => item.komoditas.toLowerCase() === 'emas') || FALLBACK_ROWS[0];
    const beras = rows.find((item) => item.komoditas.toLowerCase() === 'beras') || FALLBACK_ROWS[1];

    const hargaEmas = Math.round(Number(emas.harga_pasar) || DEFAULT_HARGA_EMAS);
    const hargaBeras = Math.round(Number(beras.harga_pasar) || DEFAULT_HARGA_BERAS);
    const nisabTahunan = Math.round(NISAB_EMAS_GRAM * hargaEmas);
    const nisabBulanan = Math.round(nisabTahunan / 12);
    const fitrahPerJiwa = Math.round(FITRAH_BERAS_KG * hargaBeras);

    return {
      source,
      komoditas: rows,
      emas: {
        ...emas,
        harga_pasar: hargaEmas,
        nisab_tahunan: nisabTahunan,
        nisab_bulanan: nisabBulanan,
      },
      beras: {
        ...beras,
        harga_pasar: hargaBeras,
        fitrah_per_jiwa: fitrahPerJiwa,
      },
    };
  },
};

export default NisabModel;
