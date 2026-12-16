import { Router } from 'express';
import pool from '../config/database.js';
import { successResponse, errorResponse } from '../utils/response.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const result = await pool.query('SELECT NOW() AS now');
    return successResponse(res, {
      status: 'healthy',
      databaseTime: result.rows[0].now,
    }, 'Server sehat dan database terhubung');
  } catch (error) {
    return next(error);
  }
});

export default router;
