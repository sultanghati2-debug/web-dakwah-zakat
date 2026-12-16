import { Router } from 'express';
import { param, query } from 'express-validator';
import {
  getAllPanduan,
  getDetailPanduan,
  getDoaByJenis,
} from '../controllers/PanduanDoaController.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get(
  '/',
  [
    query('jenis')
      .optional()
      .isIn(['tata_cara', 'niat', 'doa'])
      .withMessage("Parameter jenis harus salah satu dari: 'tata_cara', 'niat', atau 'doa'"),
  ],
  validateRequest,
  getAllPanduan
);

router.get('/doa', getDoaByJenis('doa'));
router.get('/niat', getDoaByJenis('niat'));

router.get(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('ID panduan harus berupa angka bulat positif')],
  validateRequest,
  getDetailPanduan
);

export default router;
