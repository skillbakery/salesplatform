import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import app from '../app.js';
import { pool } from '../db/pool.js';
import { resetDatabase } from './helpers/resetDatabase.js';
import { authHeader } from './helpers/auth.js';

let sales;

beforeAll(async () => {
  await resetDatabase();
  sales = await authHeader('sales');
});
afterAll(() => pool.end());

describe('sales API', () => {
  it('prices lines from the database and ignores a client-supplied price', async () => {
    const res = await request(app)
      .post('/api/sales')
      .set('Authorization', sales)
      .send({ customerId: 5, items: [{ productId: 4, quantity: 2, unitPrice: 0.01 }] });
    expect(res.status).toBe(201);
    expect(res.body.data.items[0].unitPrice).toBe(89);
    expect(res.body.data.total).toBe(178);
  });

  it('rolls the whole sale back when one line fails', async () => {
    const before = await pool.query('SELECT COUNT(*)::int AS n FROM sales');
    const res = await request(app)
      .post('/api/sales')
      .set('Authorization', sales)
      .send({ customerId: 5, items: [{ productId: 4, quantity: 1 }, { productId: 10, quantity: 999 }] });
    expect(res.status).toBe(400);
    const after = await pool.query('SELECT COUNT(*)::int AS n FROM sales');
    expect(after.rows[0].n).toBe(before.rows[0].n);
  });

  it('returns one sale with its line items', async () => {
    const res = await request(app).get('/api/sales/2').set('Authorization', sales);
    expect(res.status).toBe(200);
    expect(res.body.data.items).toHaveLength(3);
    expect(res.body.data.total).toBeCloseTo(672.48, 2);
  });
});
