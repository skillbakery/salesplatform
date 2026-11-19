// Supplied with Lab 19. Signs in as a seeded account and returns the header to send.
import request from 'supertest';
import app from '../../app.js';

const ACCOUNTS = {
  admin: { email: 'admin@salesplatform.example', password: 'Admin123!' },
  sales: { email: 'sales@salesplatform.example', password: 'Sales123!' },
};

export async function authHeader(role) {
  const res = await request(app).post('/api/auth/login').send(ACCOUNTS[role]);
  if (res.status !== 200) throw new Error(`Could not sign in as ${role}: ${res.status}`);
  return `Bearer ${res.body.data.token}`;
}
