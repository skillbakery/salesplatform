import { ValidationError } from './errors.js';

// Route parameters arrive as strings. Convert and validate before any SQL runs.
export function parseId(raw, field = 'id') {
  const id = Number(raw);
  if (!Number.isInteger(id) || id < 1) {
    throw new ValidationError({ [field]: `${field} must be a positive whole number.` });
  }
  return id;
}
