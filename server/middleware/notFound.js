import { NotFoundError } from '../utils/errors.js';

// Registered after every route: anything that reaches here matched nothing.
export function notFound(req, res, next) {
  next(new NotFoundError(`No route for ${req.method} ${req.originalUrl}`));
}
