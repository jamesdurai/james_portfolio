import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import projectRoutes from './routes/projectRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import AppError from './utils/AppError.js';

export function createApp() {
  const app = express();

  const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.set('trust proxy', 1);
  app.use(helmet());

  app.use(
    cors({
      origin(origin, callback) {
        // Allow server-to-server / curl requests with no Origin header
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new AppError(`CORS blocked origin: ${origin}`, 403));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ ok: true, service: 'james-portfolio-api' });
  });

  app.use('/api/projects', projectRoutes);
  app.use('/api/contact', contactRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
