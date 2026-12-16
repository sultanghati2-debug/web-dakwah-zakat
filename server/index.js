import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './src/routes/index.js';
import { apiRateLimiter } from './src/middlewares/rateLimiter.js';
import { sanitizeRequest } from './src/middlewares/sanitize.js';
import { globalErrorHandler, notFoundHandler } from './src/middlewares/errorHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.set('trust proxy', 1);

const rawOrigins =
  process.env.CORS_ORIGIN ||
  process.env.CLIENT_ORIGINS ||
  'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173';

const allowedOrigins = rawOrigins
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      const err = new Error('Origin tidak diizinkan oleh kebijakan CORS');
      err.status = 403;
      return callback(err);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '1mb' }));
app.use(sanitizeRequest);
app.use('/api/v1', apiRateLimiter);

app.get('/api/v1/docs', (_req, res) => {
  const specPath = path.join(__dirname, 'docs', 'openapi.json');
  if (fs.existsSync(specPath)) {
    const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
    return res.json(spec);
  }
  return res.status(404).json({
    success: false,
    message: 'Dokumen OpenAPI belum tersedia',
    data: null,
  });
});

app.use('/api/v1', routes);
app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
