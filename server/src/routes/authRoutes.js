import { Router } from 'express';
import { body } from 'express-validator';
import { login, logout, register } from '../controllers/AuthController.js';
import { validateRequest } from '../middlewares/validateRequest.js';

const router = Router();

router.post(
  '/register',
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
    body('email').trim().isEmail().withMessage('Format email tidak valid'),
    body('password')
      .isLength({ min: 6, max: 100 })
      .withMessage('Kata sandi minimal 6 karakter'),
    body('no_telepon').optional().trim().isLength({ max: 30 }),
    body('kota').optional().trim().isLength({ max: 100 }),
  ],
  validateRequest,
  register
);

router.post(
  '/login',
  [
    body('email').trim().isEmail().withMessage('Format email tidak valid'),
    body('password').notEmpty().withMessage('Kata sandi wajib diisi'),
  ],
  validateRequest,
  login
);

router.post('/logout', logout);

export default router;
