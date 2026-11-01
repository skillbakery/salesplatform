import { Router } from 'express';
import {
  listCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from '../controllers/customerController.js';
import { validateCustomer } from '../middleware/validateCustomer.js';

const router = Router();

router.get('/', listCustomers);
router.get('/:id', getCustomer);
// Validation runs first; an invalid body never reaches the controller.
router.post('/', validateCustomer, createCustomer);
router.put('/:id', validateCustomer, updateCustomer);
router.delete('/:id', deleteCustomer);

export default router;
