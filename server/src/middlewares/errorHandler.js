import { errorResponse } from '../utils/response.js';

export const notFoundHandler = (req, res) =>
  errorResponse(res, `Route tidak ditemukan: ${req.method} ${req.originalUrl}`, 404);

export const globalErrorHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.type === 'entity.parse.failed') {
    return errorResponse(res, 'Format JSON request tidak valid', 400);
  }

  const status = err.status || err.statusCode || 500;
  const isProd = process.env.NODE_ENV === 'production';
  const message =
    status >= 500 && isProd
      ? 'Terjadi kesalahan internal pada server'
      : err.message || 'Terjadi kesalahan pada server';

  return errorResponse(res, message, status);
};
