import { Router } from 'express';
import {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { validateProduct } from '../middleware/validateProduct.js';
import { requireRole } from '../middleware/requireRole.js';

const router = Router();

// Everyone signed in can read the catalogue (the sale form needs it);
// only administrators can change it.
router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', requireRole('admin'), validateProduct, createProduct);
router.put('/:id', requireRole('admin'), validateProduct, updateProduct);
router.delete('/:id', requireRole('admin'), deleteProduct);

export default router;
