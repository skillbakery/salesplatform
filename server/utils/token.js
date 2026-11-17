import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

// The token carries who the user is (sub) and what they may do (role).
// It is SIGNED, not encrypted: anyone can read it, nobody can alter it undetected.
export function signToken(user) {
  return jwt.sign({ sub: String(user.id), role: user.role, name: user.name }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

export function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret); // throws if tampered with or expired
}
