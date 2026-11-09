import { pool } from '../db/pool.js';

// Sales data access. Lab 16 adds joined history, one sale's detail, and the
// transactional create.
export async function listSales() {
  const { rows } = await pool.query(
    `SELECT id,
            customer_id AS "customerId",
            sale_date   AS "saleDate",
            total::float8 AS total
     FROM sales
     ORDER BY sale_date DESC, id DESC`,
  );
  return rows;
}
