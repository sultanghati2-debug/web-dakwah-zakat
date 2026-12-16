import EdukasiModel from '../models/EdukasiModel.js';
import { memoryCache } from '../utils/cache.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const getAllEdukasi = async (req, res, next) => {
  try {
    const kategori = req.query.kategori ? String(req.query.kategori).trim() : '';
    const cacheKey = `edukasi:all:${kategori.toLowerCase() || 'default'}`;
    const cached = memoryCache.get(cacheKey);

    if (cached) {
      res.set('X-Cache', 'HIT');
      return successResponse(res, cached, 'Data edukasi fiqh zakat berhasil diambil');
    }

    const items = await EdukasiModel.findAll({ kategori });
    const payload = {
      total: items.length,
      kategori: kategori || 'semua',
      items,
    };

    memoryCache.set(cacheKey, payload);
    res.set('X-Cache', 'MISS');
    return successResponse(res, payload, 'Data edukasi fiqh zakat berhasil diambil');
  } catch (error) {
    return next(error);
  }
};

export const getEdukasiBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const cacheKey = `edukasi:slug:${slug}`;
    const cached = memoryCache.get(cacheKey);

    if (cached) {
      res.set('X-Cache', 'HIT');
      return successResponse(res, cached, 'Detail materi edukasi berhasil diambil');
    }

    const item = await EdukasiModel.findBySlug(slug);
    if (!item) {
      return errorResponse(res, `Materi edukasi dengan slug '${slug}' tidak ditemukan`, 404);
    }

    memoryCache.set(cacheKey, item);
    res.set('X-Cache', 'MISS');
    return successResponse(res, item, 'Detail materi edukasi berhasil diambil');
  } catch (error) {
    return next(error);
  }
};

export const getMustahikList = async (req, res, next) => {
  try {
    const cacheKey = 'edukasi:mustahik';
    const cached = memoryCache.get(cacheKey);

    if (cached) {
      res.set('X-Cache', 'HIT');
      return successResponse(res, cached, 'Daftar 8 golongan mustahik berhasil diambil');
    }

    const items = await EdukasiModel.findMustahikList();
    const payload = {
      total: items.length,
      dalil_utama: {
        sumber: 'QS. At-Taubah: 60 (Terjemahan Kemenag RI)',
        arab: 'إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ ۖ فَرِيضَةً مِنَ اللَّهِ ۗ وَاللَّهُ عَلِيمٌ حَكِيمٌ',
        latin:
          'Innamash-shadaqaatu lil-fuqaraa’i wal-masaakiini wal-‘aamiliina ‘alaihaa wal-mu’allafati quluubuhum wa fir-riqaabi wal-ghaarimiina wa fii sabiilillaahi wabnis-sabiil, fariidhatan minallaah, wallaahu ‘aliimun hakiim.',
        terjemahan:
          'Sesungguhnya zakat itu hanyalah untuk orang-orang fakir, orang miskin, amil zakat, yang dilunakkan hatinya (mualaf), untuk (memerdekakan) hamba sahaya, untuk (membebaskan) orang yang berutang, untuk jalan Allah dan untuk orang yang sedang dalam perjalanan, sebagai kewajiban dari Allah. Allah Maha Mengetahui, Mahabijaksana.',
      },
      items,
    };

    memoryCache.set(cacheKey, payload);
    res.set('X-Cache', 'MISS');
    return successResponse(res, payload, 'Daftar 8 golongan mustahik berhasil diambil');
  } catch (error) {
    return next(error);
  }
};

export const EdukasiZakatController = {
  getAllEdukasi,
  getEdukasiBySlug,
  getMustahikList,
};

export default EdukasiZakatController;
