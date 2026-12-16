import NisabModel from '../models/NisabModel.js';
import ZakatCalculatorService from '../services/ZakatCalculatorService.js';
import { errorResponse, successResponse } from '../utils/response.js';

export const getNisab = async (_req, res, next) => {
  try {
    const acuan = await NisabModel.getAcuanHarga();
    return successResponse(res, acuan, 'Data harga acuan nisab berhasil diambil');
  } catch (error) {
    return next(error);
  }
};

export const hitungZakat = async (req, res, next) => {
  try {
    const { jenis } = req.body;
    const acuan = await NisabModel.getAcuanHarga();

    let hasil;

    if (jenis === 'penghasilan') {
      const pendapatan =
        Number(req.body.pendapatan ?? 0) + Number(req.body.penghasilanTambahan ?? 0);
      const pengeluaran = Number(req.body.pengeluaran ?? 0);
      const hargaEmas =
        req.body.hargaEmas !== undefined
          ? Number(req.body.hargaEmas)
          : acuan.emas.harga_pasar;

      hasil = ZakatCalculatorService.calculateZakatPenghasilan(
        pendapatan,
        pengeluaran,
        hargaEmas
      );
    } else if (jenis === 'maal') {
      const aset =
        req.body.aset !== undefined
          ? Number(req.body.aset)
          : Number(req.body.tabungan ?? 0) +
            Number(req.body.emasPerak ?? 0) +
            Number(req.body.investasi ?? 0);
      const hutang = Number(req.body.hutang ?? 0);
      const haulTerpenuhi =
        req.body.haulTerpenuhi !== undefined ? Boolean(req.body.haulTerpenuhi) : true;
      const hargaEmas =
        req.body.hargaEmas !== undefined
          ? Number(req.body.hargaEmas)
          : acuan.emas.harga_pasar;

      hasil = ZakatCalculatorService.calculateZakatMaal(
        aset,
        hutang,
        haulTerpenuhi,
        hargaEmas
      );
    } else if (jenis === 'fitrah') {
      const jumlahJiwa = Number(req.body.jumlahJiwa ?? 1);
      const hargaBeras =
        req.body.hargaBeras !== undefined
          ? Number(req.body.hargaBeras)
          : acuan.beras.harga_pasar;

      hasil = ZakatCalculatorService.calculateZakatFitrah(jumlahJiwa, hargaBeras);
    } else {
      return errorResponse(
        res,
        "Jenis zakat tidak valid. Pilih 'penghasilan', 'maal', atau 'fitrah'.",
        400
      );
    }

    return successResponse(
      res,
      {
        ...hasil,
        sumberAcuan: acuan.source,
        dihitungPada: new Date().toISOString(),
      },
      'Perhitungan zakat berhasil diproses'
    );
  } catch (error) {
    return next(error);
  }
};

export const ZakatCalculatorController = {
  getNisab,
  hitungZakat,
};

export default ZakatCalculatorController;
