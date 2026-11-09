import { pool } from '../db/pool.js';

// The data-access layer for customers. Every SQL statement for this table
// lives here, and every value reaches PostgreSQL as a $n parameter - never
// pasted into the SQL text.

const COLUMNS = 'id, name, email, phone, company, status';

// Whitelisted sort orders. User input picks a KEY; only our own SQL text is used.
export const SORTS = {
  name: 'name ASC',
  '-name': 'name DESC',
  company: 'company ASC',
  '-company': 'company DESC',
  newest: 'created_at DESC',
  oldest: 'created_at ASC',
};

export async function listCustomers({ search, status, sort } = {}) {
  const conditions = [];
  const params = [];

  if (search) {
    params.push(`%${search}%`);
    const n = params.length;
    conditions.push(`(name ILIKE $${n} OR email ILIKE $${n} OR company ILIKE $${n})`);
  }
  if (status) {
    params.push(status);
    conditions.push(`status = $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderBy = SORTS[sort] ?? SORTS.name;
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM customers ${where} ORDER BY ${orderBy}, id`, params);
  return rows;
}

export async function getCustomer(id) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM customers WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createCustomer({ name, email, phone = '', company = '', status = 'active' }) {
  const { rows } = await pool.query(
    `INSERT INTO customers (name, email, phone, company, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${COLUMNS}`,
    [name, email, phone, company, status],
  );
  return rows[0];
}

export async function updateCustomer(id, { name, email, phone = '', company = '', status = 'active' }) {
  const { rows } = await pool.query(
    `UPDATE customers
     SET name = $1, email = $2, phone = $3, company = $4, status = $5
     WHERE id = $6
     RETURNING ${COLUMNS}`,
    [name, email, phone, company, status, id],
  );
  return rows[0] ?? null;
}

export async function deleteCustomer(id) {
  const { rowCount } = await pool.query('DELETE FROM customers WHERE id = $1', [id]);
  return rowCount > 0;
}
