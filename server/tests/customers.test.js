import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import app from '../app.js';
import { pool } from '../db/pool.js';
import { resetDatabase } from './helpers/resetDatabase.js';
import { authHeader } from './helpers/auth.js';

let admin;
let sales;

beforeAll(async () => {
  await resetDatabase();
  admin = await authHeader('admin');
  sales = await authHeader('sales');
});
afterAll(() => pool.end());

describe('customers API', () => {
  it('lists the seeded customers in the success envelope', async () => {
    const res = await request(app).get('/api/customers').set('Authorization', sales);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(8);
  });

  it('treats a SQL-looking search term as plain text', async () => {
    const res = await request(app)
      .get('/api/customers')
      .query({ search: "' OR 1=1 --" })
      .set('Authorization', sales);
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(0);
  });

  it('creates a customer and rejects a duplicate email with 409', async () => {
    const body = { name: 'Lena Fischer', email: 'lena@alpinetools.example', phone: '5550199921', company: 'Alpine Tools' };
    const created = await request(app).post('/api/customers').set('Authorization', sales).send(body);
    expect(created.status).toBe(201);
    expect(created.body.data.id).toBeGreaterThan(8);
    const duplicate = await request(app).post('/api/customers').set('Authorization', sales).send(body);
    expect(duplicate.status).toBe(409);
    expect(duplicate.body.error.details.email).toBeDefined();
  });

  it('rejects invalid fields with 400 and one message per field', async () => {
    const res = await request(app)
      .post('/api/customers')
      .set('Authorization', sales)
      .send({ name: '', email: 'nope', phone: '12' });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.error.details)).toEqual(['name', 'email', 'phone']);
  });

  it('lets only an administrator delete', async () => {
    const asSales = await request(app).delete('/api/customers/8').set('Authorization', sales);
    expect(asSales.status).toBe(403);
    const asAdmin = await request(app).delete('/api/customers/8').set('Authorization', admin);
    expect(asAdmin.status).toBe(204);
  });
});
