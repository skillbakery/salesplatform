import * as userService from '../services/userService.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { signToken } from '../utils/token.js';
import { NotFoundError, UnauthorizedError } from '../utils/errors.js';
import { sendSuccess } from '../utils/respond.js';

export async function register(req, res) {
  const { name, email, password } = req.body;
  const passwordHash = await hashPassword(password);
  const user = await userService.createUser({ name, email, passwordHash }); // duplicate email -> 409
  sendSuccess(res, { user, token: signToken(user) }, 201);
}

export async function login(req, res) {
  const { email, password } = req.body;
  const found = await userService.findUserForLogin(email);
  // Same message whether the email or the password was wrong: don't reveal which accounts exist.
  if (!found || !(await verifyPassword(password, found.passwordHash))) {
    throw new UnauthorizedError('Email or password is incorrect.');
  }
  const { passwordHash, ...user } = found; // never send the hash
  sendSuccess(res, { user, token: signToken(user) });
}

export async function me(req, res) {
  const user = await userService.findUserById(req.user.id);
  if (!user) throw new NotFoundError('User no longer exists.');
  sendSuccess(res, user);
}
