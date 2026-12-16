import { Router } from 'express';
import { query } from 'express-validator';
import {
  getFAQList,
  getKategoriFAQ,
  getRujukanList,
  searchFAQ,
} from '../controllers/FAQController.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.get(
  '/',
  [query('kategori').optional().isString().isLength({ max: 100 })],
  validateRequest,
  getFAQList
);

router.get(
  '/search',
  [
    query('q').optional().isString().isLength({ max: 150 }).withMessage('Kata kunci maksimal 150 karakter'),
    query('kategori').optional().isString().isLength({ max: 100 }),
  ],
  validateRequest,
  searchFAQ
);

router.get('/kategori', getKategoriFAQ);
router.get('/rujukan', getRujukanList);

export default router;
