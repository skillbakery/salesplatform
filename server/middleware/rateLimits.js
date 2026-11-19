import { rateLimit } from 'express-rate-limit';
import { env } from '../config/env.js';

const tooMany = { success: false, error: { message: 'Too many requests. Please wait and try again.' } };

// General ceiling for the whole API: 300 requests per 15 minutes per client IP.
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: tooMany,
});

// Sign-in is the endpoint attackers hammer: 10 attempts per 15 minutes.
// Tests sign in many times, so the test environment gets a generous limit.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.isTest ? 1000 : 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: tooMany,
});
