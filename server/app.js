import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import customerRoutes from './routes/customerRoutes.js';
import productRoutes from './routes/productRoutes.js';
import saleRoutes from './routes/saleRoutes.js';
import { requestLogger } from './middleware/requestLogger.js';
import { requireAuth } from './middleware/requireAuth.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { sendSuccess } from './utils/respond.js';
import { checkDatabase } from './db/pool.js';
import { env } from './config/env.js';

const app = express();

app.use(requestLogger);
app.use(cors({ origin: env.clientOrigin }));
app.use(express.json());

app.get('/health', async (req, res) => {
  sendSuccess(res, { status: 'ok', database: await checkDatabase(), uptimeSeconds: Math.round(process.uptime()) });
});

// Public: register and sign in.
app.use('/api/auth', authRoutes);

// Everything below requires a valid token.
app.use('/api/customers', requireAuth, customerRoutes);
app.use('/api/products', requireAuth, productRoutes);
app.use('/api/sales', requireAuth, saleRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
