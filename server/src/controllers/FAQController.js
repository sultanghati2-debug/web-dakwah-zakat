import FaqModel from '../models/FaqModel.js';
import { rujukanFiqhData } from '../data/seedData.js';
import { successResponse } from '../utils/response.js';

export const getFAQList = async (req, res, next) => {
  try {
    const kategori = req.query.kategori ? String(req.query.kategori).trim() : '';
    const items = await FaqModel.findAll({ kategori });

    return successResponse(
      res,
      {
        total: items.length,
        kategori: kategori || 'semua',
        items,
      },
      'Daftar FAQ zakat berhasil diambil'
    );
  } catch (error) {
    return next(error);
  }
};

export const searchFAQ = async (req, res, next) => {
  try {
    const q = req.query.q ? String(req.query.q).trim() : '';
    const kategori = req.query.kategori ? String(req.query.kategori).trim() : '';
    const items = await FaqModel.search(q, kategori);

    return successResponse(
      res,
      {
        query: q,
        kategori: kategori || 'semua',
        total: items.length,
        items,
      },
      items.length > 0
        ? `Ditemukan ${items.length} hasil untuk pencarian '${q}'`
        : `Tidak ditemukan hasil untuk pencarian '${q}'`
    );
  } catch (error) {
    return next(error);
  }
};

export const getKategoriFAQ = async (_req, res, next) => {
  try {
    const categories = await FaqModel.getCategories();
    return successResponse(
      res,
      {
        total: categories.length,
        items: categories,
      },
      'Daftar kategori FAQ zakat berhasil diambil'
    );
  } catch (error) {
    return next(error);
  }
};

export const getRujukanList = (_req, res) =>
  successResponse(
    res,
    {
      total: rujukanFiqhData.length,
      items: rujukanFiqhData,
    },
    'Daftar rujukan kitab fiqh dan regulasi zakat berhasil diambil'
  );

export const FAQController = {
  getFAQList,
  searchFAQ,
  getKategoriFAQ,
  getRujukanList,
};

export default FAQController;
