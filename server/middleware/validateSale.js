import { ValidationError } from '../utils/errors.js';

// Validates the WHOLE order before any SQL runs:
// { customerId: 4, items: [ { productId: 3, quantity: 2 }, ... ] }
// Prices are deliberately NOT accepted from the client - the server looks them up.
export function validateSale(req, res, next) {
  const body = req.body ?? {};
  const errors = {};
  const customerId = Number(body.customerId);

  if (!Number.isInteger(customerId) || customerId < 1) {
    errors.customerId = 'Choose a customer.';
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    errors.items = 'Add at least one product line.';
  } else {
    const seen = new Set();
    body.items.forEach((item, index) => {
      const productId = Number(item?.productId);
      const quantity = Number(item?.quantity);
      if (!Number.isInteger(productId) || productId < 1) {
        errors[`items[${index}].productId`] = 'Choose a product.';
      } else if (seen.has(productId)) {
        errors[`items[${index}].productId`] = 'Each product may appear on only one line.';
      }
      seen.add(productId);
      if (!Number.isInteger(quantity) || quantity < 1) {
        errors[`items[${index}].quantity`] = 'Quantity must be a whole number of 1 or more.';
      }
    });
  }

  if (Object.keys(errors).length > 0) return next(new ValidationError(errors));

  req.body = {
    customerId,
    items: body.items.map((item) => ({ productId: Number(item.productId), quantity: Number(item.quantity) })),
  };
  next();
}
