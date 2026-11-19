import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import app from '../app.js';
import { pool } from '../db/pool.js';
import { resetDatabase } from './helpers/resetDatabase.js';
import { authHeader } from './helpers/auth.js';

beforeAll(resetDatabase);
afterAll(() => pool.end());

describe('POST /api/auth/login', () => {
  it('returns a token and the user - but never the password hash', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@salesplatform.example', password: 'Admin123!' });
    expect(res.status).toBe(200);
    expect(res.body.data.token).toBeTruthy();
    expect(res.body.data.user.role).toBe('admin');
    expect(res.body.data.user).not.toHaveProperty('passwordHash');
  });

  it('refuses a wrong password with 401 and a vague message', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@salesplatform.example', password: 'not-it' });
    expect(res.status).toBe(401);
    expect(res.body.error.message).toBe('Email or password is incorrect.');
  });
});

describe('protected routes', () => {
  it('refuses a request without a token', async () => {
    const res = await request(app).get('/api/customers');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('refuses a tampered token', async () => {
    const header = await authHeader('sales');
    const res = await request(app).get('/api/customers').set('Authorization', `${header}x`);
    expect(res.status).toBe(401);
  });

  it('returns the signed-in user from /api/auth/me', async () => {
    const res = await request(app).get('/api/auth/me').set('Authorization', await authHeader('sales'));
    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe('sales@salesplatform.example');
  });
});

describe('POST /api/auth/register', () => {
  it('always creates a sales user, whatever role is requested', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Riley Rep', email: 'riley@salesplatform.example', password: 'Riley-pass-1', role: 'admin' });
    expect(res.status).toBe(201);
    expect(res.body.data.user.role).toBe('sales');
  });
});
