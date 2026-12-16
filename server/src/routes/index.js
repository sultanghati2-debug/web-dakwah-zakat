import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import edukasiRoutes from './edukasiRoutes.js';
import panduanRoutes from './panduanRoutes.js';
import kalkulatorRoutes from './kalkulatorRoutes.js';
import faqRoutes from './faqRoutes.js';
import authRoutes from './authRoutes.js';
import profileRoutes from './profileRoutes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/edukasi', edukasiRoutes);
router.use('/panduan', panduanRoutes);
router.use('/kalkulator', kalkulatorRoutes);
router.use('/faq', faqRoutes);

export default router;
