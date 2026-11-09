import { ValidationError } from '../utils/errors.js';

export function validateProduct(req, res, next) {
  const body = req.body ?? {};
  const errors = {};
  const sku = typeof body.sku === 'string' ? body.sku.trim().toUpperCase() : '';
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const price = Number(body.price);
  const stock = body.stock === undefined ? 0 : Number(body.stock);

  if (!sku) errors.sku = 'SKU is required.';
  if (!name) errors.name = 'Name is required.';
  if (body.price === undefined || !Number.isFinite(price) || price < 0) {
    errors.price = 'Price must be a number of zero or more.';
  }
  if (!Number.isInteger(stock) || stock < 0) errors.stock = 'Stock must be a whole number of zero or more.';
  if (body.active !== undefined && typeof body.active !== 'boolean') errors.active = 'Active must be true or false.';

  if (Object.keys(errors).length > 0) return next(new ValidationError(errors));
  req.body = { sku, name, price, stock, active: body.active ?? true };
  next();
}
