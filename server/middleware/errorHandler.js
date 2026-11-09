import { AppError } from '../utils/errors.js';

// PostgreSQL error codes (SQLSTATE) we translate into API responses.
const PG_ERRORS = {
  23505: { status: 409, message: 'A record with that value already exists.' },        // unique_violation
  23503: { status: 400, message: 'The request refers to a record that does not exist or is still in use.' }, // foreign_key_violation
  23514: { status: 400, message: 'A value breaks a database rule.' },                  // check_violation
  '22P02': { status: 400, message: 'A value has the wrong format.' },                  // invalid_text_representation
};

// Codes that mean "we could not reach or use the database at all".
const CONNECTION_ERRORS = new Set([
  'ECONNREFUSED', 'ENOTFOUND', 'ETIMEDOUT', '57P01', '57P03', '08000', '08001', '08003', '08006', '3D000', '28P01', '28000',
]);

function uniqueFieldDetails(constraint = '') {
  // customers_email_key -> { email: '...' }
  const match = /^[a-z_]+?_([a-z]+)_key$/.exec(constraint);
  return match ? { [match[1]]: `This ${match[1]} is already in use.` } : undefined;
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  let status = 500;
  let message = 'Something went wrong on the server.';
  let details;

  if (err instanceof AppError) {
    ({ status, message, details } = err);
  } else if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'The request body is not valid JSON.';
  } else if (err.code && PG_ERRORS[err.code]) {
    ({ status, message } = PG_ERRORS[err.code]);
    if (err.code === '23505') details = uniqueFieldDetails(err.constraint);
  } else if (err.code && CONNECTION_ERRORS.has(err.code)) {
    status = 503;
    message = 'The database is unavailable. Try again shortly.';
  }

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({ success: false, error: { message, ...(details ? { details } : {}) } });
}
