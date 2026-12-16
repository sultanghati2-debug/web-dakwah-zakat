import PanduanDoaModel from '../models/PanduanDoaModel.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const getAllPanduan = async (req, res, next) => {
  try {
    const jenis = req.query.jenis ? String(req.query.jenis).trim() : '';
    const items = await PanduanDoaModel.findAll({ jenis });

    const grouped = {
      tata_cara: items.filter((item) => item.jenis === 'tata_cara'),
      niat: items.filter((item) => item.jenis === 'niat'),
      doa: items.filter((item) => item.jenis === 'doa'),
    };

    return successResponse(
      res,
      {
        total: items.length,
        filter_jenis: jenis || 'semua',
        items,
        grouped,
      },
      'Data panduan ibadah, niat, dan doa zakat berhasil diambil'
    );
  } catch (error) {
    return next(error);
  }
};

export const getDoaByJenis = (jenisDefault) => async (req, res, next) => {
  try {
    const jenis = jenisDefault || String(req.query.jenis || 'doa').trim();
    const items = await PanduanDoaModel.findByJenis(jenis);
    return successResponse(
      res,
      {
        jenis,
        total: items.length,
        items,
      },
      `Daftar ${jenis} zakat berhasil diambil`
    );
  } catch (error) {
    return next(error);
  }
};

export const getDetailPanduan = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const item = await PanduanDoaModel.findById(id);
    if (!item) {
      return errorResponse(res, `Panduan atau doa dengan ID ${id} tidak ditemukan`, 404);
    }
    return successResponse(res, item, 'Detail panduan/doa berhasil diambil');
  } catch (error) {
    return next(error);
  }
};

export const PanduanDoaController = {
  getAllPanduan,
  getDoaByJenis,
  getDetailPanduan,
};

export default PanduanDoaController;
