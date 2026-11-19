import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/authRoutes.js';
import customerRoutes from './routes/customerRoutes.js';
import productRoutes from './routes/productRoutes.js';
import saleRoutes from './routes/saleRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import { requestLogger } from './middleware/requestLogger.js';
import { requireAuth } from './middleware/requireAuth.js';
import { apiLimiter } from './middleware/rateLimits.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { sendSuccess } from './utils/respond.js';
import { checkDatabase } from './db/pool.js';
import { env } from './config/env.js';

const app = express();

// Behind a hosting proxy, req.ip would otherwise be the proxy's address.
if (env.trustProxy) app.set('trust proxy', env.trustProxy);

if (!env.isTest) app.use(requestLogger);
app.use(helmet());                                  // secure response headers
app.use(cors({ origin: env.clientOrigin }));        // only our front end may call us
app.use(express.json({ limit: '100kb' }));          // refuse oversized bodies

app.get('/health', async (req, res) => {
  sendSuccess(res, { status: 'ok', database: await checkDatabase(), uptimeSeconds: Math.round(process.uptime()) });
});

app.use('/api', apiLimiter);                        // unrestricted request volume -> capped
app.use('/api/auth', authRoutes);
app.use('/api/customers', requireAuth, customerRoutes);
app.use('/api/products', requireAuth, productRoutes);
app.use('/api/sales', requireAuth, saleRoutes);
app.use('/api/reports', requireAuth, reportRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
