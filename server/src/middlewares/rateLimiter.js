import rateLimit from 'express-rate-limit';

export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 menit
  limit: Number(process.env.RATE_LIMIT_MAX) || 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (_req, res) =>
    res.status(429).json({
      success: false,
      message: 'Terlalu banyak permintaan. Silakan coba beberapa saat lagi.',
      data: null,
    }),
});

export const calculatorRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.CALC_RATE_LIMIT_MAX) || 60,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (_req, res) =>
    res.status(429).json({
      success: false,
      message: 'Batas permintaan kalkulator tercapai. Tunggu sebentar lalu coba lagi.',
      data: null,
    }),
});
