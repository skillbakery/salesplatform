import { ValidationError } from '../utils/errors.js';

// The same rules the React CustomerForm applies - the server never trusts the client.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\d{10}$/;
const STATUSES = ['active', 'inactive'];

export function validateCustomer(req, res, next) {
  const body = req.body ?? {};
  const errors = {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';

  if (!name) errors.name = 'Name is required.';
  if (!email) errors.email = 'Email is required.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Email must be a valid address.';
  if (phone && !PHONE_PATTERN.test(phone)) errors.phone = 'Phone must be exactly 10 digits.';
  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    errors.status = 'Status must be active or inactive.';
  }

  if (Object.keys(errors).length > 0) {
    return next(new ValidationError(errors)); // skip the controller, go to the error handler
  }

  req.body = { ...body, name, email, phone };
  next();
}
