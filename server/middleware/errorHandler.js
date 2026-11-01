import { AppError } from '../utils/errors.js';

// Four parameters tell Express this is an ERROR handler. Every failure in the
// app arrives here and leaves as the same envelope: { success: false, error }.
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  let status = 500;
  let message = 'Something went wrong on the server.';
  let details;

  if (err instanceof AppError) {
    status = err.status;
    message = err.message;
    details = err.details;
  } else if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'The request body is not valid JSON.';
  }

  if (status >= 500) {
    console.error(err); // log the full error for developers, never send it to clients
  }

  res.status(status).json({ success: false, error: { message, ...(details ? { details } : {}) } });
}
