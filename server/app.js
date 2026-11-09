import express from 'express';
import customerRoutes from './routes/customerRoutes.js';
import productRoutes from './routes/productRoutes.js';
import saleRoutes from './routes/saleRoutes.js';
import { requestLogger } from './middleware/requestLogger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { sendSuccess } from './utils/respond.js';
import { checkDatabase } from './db/pool.js';

const app = express();

app.use(requestLogger);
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
