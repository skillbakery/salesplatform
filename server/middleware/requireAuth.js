import { verifyToken } from '../utils/token.js';
import { UnauthorizedError } from '../utils/errors.js';

// AUTHENTICATION: who is calling? Reads "Authorization: Bearer <token>",
// verifies the signature and expiry, and records the caller on req.user.
export function requireAuth(req, res, next) {
  const header = req.get('Authorization') ?? '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return next(new UnauthorizedError('Sign in to continue.'));
  }
  try {
    const payload = verifyToken(token);
    req.user = { id: Number(payload.sub), role: payload.role, name: payload.name };
    next();
  } catch {
    next(new UnauthorizedError('Your session has expired or is invalid. Sign in again.'));
  }
}
