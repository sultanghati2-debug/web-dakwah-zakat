import { Router } from 'express';
import { body } from 'express-validator';
import {
  changePassword,
  getProfile,
  updateProfile,
} from '../controllers/AuthController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.use(requireAuth);

router.get('/', getProfile);

router.put(
  '/',
  [
    body('nama_lengkap')
      .trim()
      .isLength({ min: 2, max: 150 })
      .withMessage('Nama lengkap wajib diisi (2–150 karakter)'),
    body('username')
      .optional()
      .trim()
      .isLength({ max: 80 })
      .withMessage('Nama panggilan maksimal 80 karakter'),
    body('no_telepon')
      .optional()
      .trim()
      .isLength({ max: 30 })
      .withMessage('Nomor telepon maksimal 30 karakter'),
    body('kota')
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage('Kota/domisili maksimal 100 karakter'),
    body('bio')
      .optional()
      .trim()
      .isLength({ max: 400 })
      .withMessage('Bio maksimal 400 karakter'),
    body('preferensi_zakat')
      .optional()
      .isIn(['penghasilan', 'maal', 'fitrah'])
      .withMessage("Preferensi zakat harus 'penghasilan', 'maal', atau 'fitrah'"),
  ],
  validateRequest,
  updateProfile
);

router.put(
  '/password',
  [
    body('password_lama').notEmpty().withMessage('Kata sandi saat ini wajib diisi'),
    body('password_baru')
      .isLength({ min: 6, max: 100 })
      .withMessage('Kata sandi baru minimal 6 karakter'),
  ],
  validateRequest,
  changePassword
);

export default router;
