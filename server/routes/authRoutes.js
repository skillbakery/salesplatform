import { Router } from 'express';
import { register, login, me } from '../controllers/authController.js';
import { validateLogin, validateRegister } from '../middleware/validateAuth.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { loginLimiter } from '../middleware/rateLimits.js';

const router = Router();

router.post('/register', loginLimiter, validateRegister, register);
router.post('/login', loginLimiter, validateLogin, login);
router.get('/me', requireAuth, me);

export default router;
