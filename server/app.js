import express from 'express';
import customerRoutes from './routes/customerRoutes.js';

// app.js builds the Express application; server.js starts it listening.
// Keeping them apart lets tests import the app without opening a port.
const app = express();

// Parse JSON request bodies into req.body.
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptimeSeconds: Math.round(process.uptime()) });
});

// Every customer URL starts with /api/customers; the router handles the rest.
app.use('/api/customers', customerRoutes);

export default app;
