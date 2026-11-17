import { Router } from 'express';
import {
  listCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from '../controllers/customerController.js';
import { validateCustomer } from '../middleware/validateCustomer.js';
import { requireRole } from '../middleware/requireRole.js';

// Every route here is already behind requireAuth (see app.js).
const router = Router();

router.get('/', listCustomers);
router.get('/:id', getCustomer);
router.post('/', validateCustomer, createCustomer);
router.put('/:id', validateCustomer, updateCustomer);
router.delete('/:id', requireRole('admin'), deleteCustomer); // administrators only

export default router;
