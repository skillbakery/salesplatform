import { ForbiddenError, UnauthorizedError } from '../utils/errors.js';

// AUTHORIZATION: may this caller do this? Runs AFTER requireAuth.
export function requireRole(...allowed) {
  return (req, res, next) => {
    if (!req.user) return next(new UnauthorizedError());
    if (!allowed.includes(req.user.role)) return next(new ForbiddenError());
    next();
  };
}
