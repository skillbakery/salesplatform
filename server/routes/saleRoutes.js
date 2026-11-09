import { Router } from 'express';
import { listSales } from '../controllers/saleController.js';

const router = Router();

router.get('/', listSales);

export default router;
