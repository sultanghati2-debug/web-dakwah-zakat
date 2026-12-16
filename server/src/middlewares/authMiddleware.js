import { verifyAuthToken } from '../utils/auth.js';
import { errorResponse } from '../utils/response.js';

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return errorResponse(res, 'Sesi tidak ditemukan. Silakan masuk terlebih dahulu.', 401);
  }

  const token = authHeader.slice(7).trim();
  const payload = verifyAuthToken(token);
  if (!payload || !payload.sub) {
    return errorResponse(res, 'Sesi telah kedaluwarsa atau tidak valid. Silakan masuk kembali.', 401);
  }

  req.user = {
    id: Number(payload.sub),
    email: payload.email,
    role: payload.role || 'User',
  };
  return next();
};
