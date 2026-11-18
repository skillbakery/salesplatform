import { Router } from 'express';
import {
  summary,
  salesByPeriod,
  topProducts,
  salesByCustomer,
  productPerformance,
} from '../controllers/reportController.js';

const router = Router();

router.get('/summary', summary);
router.get('/sales-by-period', salesByPeriod);
router.get('/top-products', topProducts);
router.get('/sales-by-customer', salesByCustomer);
router.get('/product-performance', productPerformance);

export default router;
