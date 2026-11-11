import { Router } from 'express';
import { listSales, getSale, createSale } from '../controllers/saleController.js';
import { validateSale } from '../middleware/validateSale.js';

const router = Router();

router.get('/', listSales);
router.get('/:id', getSale);
router.post('/', validateSale, createSale);

export default router;
