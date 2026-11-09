import { pool } from '../db/pool.js';

// NUMERIC columns arrive from pg as strings (to protect precision), so price is
// cast to float8 here - acceptable for display; totals are computed in SQL.
const COLUMNS = 'id, sku, name, price::float8 AS price, stock, active';

export async function listProducts({ search, active } = {}) {
  const conditions = [];
  const params = [];
  if (search) {
    params.push(`%${search}%`);
    conditions.push(`(name ILIKE $${params.length} OR sku ILIKE $${params.length})`);
  }
  if (active === 'true' || active === 'false') {
    params.push(active === 'true');
    conditions.push(`active = $${params.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM products ${where} ORDER BY name, id`, params);
  return rows;
}

export async function getProduct(id) {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM products WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createProduct({ sku, name, price, stock = 0, active = true }) {
  const { rows } = await pool.query(
    `INSERT INTO products (sku, name, price, stock, active)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${COLUMNS}`,
    [sku, name, price, stock, active],
  );
  return rows[0];
}

export async function updateProduct(id, { sku, name, price, stock = 0, active = true }) {
  const { rows } = await pool.query(
    `UPDATE products
     SET sku = $1, name = $2, price = $3, stock = $4, active = $5
     WHERE id = $6
     RETURNING ${COLUMNS}`,
    [sku, name, price, stock, active, id],
  );
  return rows[0] ?? null;
}

export async function deleteProduct(id) {
  const { rowCount } = await pool.query('DELETE FROM products WHERE id = $1', [id]);
  return rowCount > 0;
}
