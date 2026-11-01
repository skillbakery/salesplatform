import express from 'express';
import customerRoutes from './routes/customerRoutes.js';
import { requestLogger } from './middleware/requestLogger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { sendSuccess } from './utils/respond.js';

const app = express();

// ORDER MATTERS: middleware runs top to bottom for every request.
app.use(requestLogger);          // 1. log every request, whatever happens next
app.use(express.json());         // 2. parse JSON bodies into req.body

app.get('/health', (req, res) => {
  sendSuccess(res, { status: 'ok', uptimeSeconds: Math.round(process.uptime()) });
});

app.use('/api/customers', customerRoutes); // 3. routes

app.use(notFound);               // 4. nothing matched -> 404
app.use(errorHandler);           // 5. every error ends here (must be last)

export default app;
