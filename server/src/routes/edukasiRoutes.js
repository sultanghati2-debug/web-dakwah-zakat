import { Router } from 'express';
import { param, query } from 'express-validator';
import {
  getAllEdukasi,
  getEdukasiBySlug,
  getMustahikList,
} from '../controllers/EdukasiZakatController.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get(
  '/',
  [query('kategori').optional().isString().isLength({ max: 100 })],
  validateRequest,
  getAllEdukasi
);

router.get('/mustahik', getMustahikList);

router.get(
  '/:slug',
  [
    param('slug')
      .isString()
      .matches(/^[a-z0-9-]+$/i)
      .withMessage('Format slug tidak valid'),
  ],
  validateRequest,
  getEdukasiBySlug
);

export default router;
