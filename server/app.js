import express from 'express';
import cors from 'cors';
import customerRoutes from './routes/customerRoutes.js';
import productRoutes from './routes/productRoutes.js';
import saleRoutes from './routes/saleRoutes.js';
import { requestLogger } from './middleware/requestLogger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { sendSuccess } from './utils/respond.js';
import { checkDatabase } from './db/pool.js';
import { env } from './config/env.js';

const app = express();

app.use(requestLogger);
// CORS: tell browsers that pages served from CLIENT_ORIGIN may call this API.
// Only that origin is allowed - not "*".
app.use(cors({ origin: env.clientOrigin }));
app.use(express.json());

app.get('/health', async (req, res) => {
  sendSuccess(res, { status: 'ok', database: await checkDatabase(), uptimeSeconds: Math.round(process.uptime()) });
});

app.use('/api/customers', customerRoutes);
app.use('/api/products', productRoutes);
app.use('/api/sales', saleRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
