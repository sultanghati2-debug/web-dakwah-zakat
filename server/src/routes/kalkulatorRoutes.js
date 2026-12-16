import { Router } from 'express';
import { body } from 'express-validator';
import {
  getNisab,
  hitungZakat,
} from '../controllers/ZakatCalculatorController.js';
import { calculatorRateLimiter } from '../middlewares/rateLimiter.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get('/nisab', getNisab);

router.post(
  '/hitung',
  calculatorRateLimiter,
  [
    body('jenis')
      .isIn(['penghasilan', 'maal', 'fitrah'])
      .withMessage("Jenis zakat wajib diisi: 'penghasilan', 'maal', atau 'fitrah'"),
    body('pendapatan')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Pendapatan harus berupa angka >= 0'),
    body('penghasilanTambahan')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Penghasilan tambahan harus berupa angka >= 0'),
    body('pengeluaran')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Pengeluaran harus berupa angka >= 0'),
    body('aset')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Total aset harus berupa angka >= 0'),
    body('tabungan')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Tabungan harus berupa angka >= 0'),
    body('emasPerak')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Nilai emas/perak harus berupa angka >= 0'),
    body('investasi')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Nilai investasi harus berupa angka >= 0'),
    body('hutang')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Hutang jatuh tempo harus berupa angka >= 0'),
    body('haulTerpenuhi')
      .optional()
      .isBoolean()
      .withMessage('haulTerpenuhi harus berupa boolean'),
    body('jumlahJiwa')
      .optional()
      .isInt({ min: 1, max: 1000 })
      .withMessage('Jumlah jiwa harus berupa angka bulat antara 1 hingga 1000'),
    body('hargaEmas')
      .optional()
      .isFloat({ min: 1000 })
      .withMessage('Harga emas acuan tidak valid'),
    body('hargaBeras')
      .optional()
      .isFloat({ min: 1000 })
      .withMessage('Harga beras acuan tidak valid'),
  ],
  validateRequest,
  hitungZakat
);

export default router;
