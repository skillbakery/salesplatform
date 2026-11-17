import { ValidationError } from '../utils/errors.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(req, res, next) {
  const body = req.body ?? {};
  const errors = {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!name) errors.name = 'Name is required.';
  if (!EMAIL_PATTERN.test(email)) errors.email = 'A valid email is required.';
  if (password.length < 8) errors.password = 'Password must be at least 8 characters.';
  if (Object.keys(errors).length > 0) return next(new ValidationError(errors));
  req.body = { name, email, password };
  next();
}

export function validateLogin(req, res, next) {
  const body = req.body ?? {};
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || !password) {
    return next(new ValidationError({ email: 'Email and password are required.' }));
  }
  req.body = { email, password };
  next();
}
