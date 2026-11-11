import { pool } from '../db/pool.js';
import { ValidationError } from '../utils/errors.js';

// Sales history: one row per sale, with the customer's name joined in.
export async function listSales() {
  const { rows } = await pool.query(
    `SELECT s.id,
            s.customer_id     AS "customerId",
            c.name            AS "customerName",
            s.sale_date       AS "saleDate",
            s.total::float8   AS total,
            COUNT(si.id)::int AS "itemCount"
     FROM sales s
     JOIN customers c ON c.id = s.customer_id
     LEFT JOIN sale_items si ON si.sale_id = s.id
     GROUP BY s.id, c.name
     ORDER BY s.sale_date DESC, s.id DESC`,
  );
  return rows;
}

// One sale: the header plus all of its line items.
export async function getSale(id) {
  const header = await pool.query(
    `SELECT s.id,
            s.customer_id   AS "customerId",
            c.name          AS "customerName",
            s.sale_date     AS "saleDate",
            s.total::float8 AS total
     FROM sales s
     JOIN customers c ON c.id = s.customer_id
     WHERE s.id = $1`,
    [id],
  );
  if (header.rowCount === 0) return null;

  const items = await pool.query(
    `SELECT si.id,
            si.sale_id            AS "saleId",
            si.product_id         AS "productId",
            p.name                AS "productName",
            p.sku,
            si.quantity,
            si.unit_price::float8 AS "unitPrice",
            si.line_total::float8 AS "lineTotal"
     FROM sale_items si
     JOIN products p ON p.id = si.product_id
     WHERE si.sale_id = $1
     ORDER BY si.id`,
    [id],
  );
  return { ...header.rows[0], items: items.rows };
}

// Create a sale and its lines as ONE unit of work. Every statement runs on the
// same client inside BEGIN ... COMMIT; any failure rolls ALL of them back, so a
// sale can never exist with half of its lines.
export async function createSale({ customerId, items }, userId = null) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const customer = await client.query('SELECT id FROM customers WHERE id = $1', [customerId]);
    if (customer.rowCount === 0) {
      throw new ValidationError({ customerId: `Customer ${customerId} does not exist.` });
    }

    const header = await client.query(
      'INSERT INTO sales (customer_id, user_id) VALUES ($1, $2) RETURNING id',
      [customerId, userId],
    );
    const saleId = header.rows[0].id;

    for (const [index, item] of items.entries()) {
      // Take stock first; zero rows updated means unknown, inactive or insufficient.
      const stock = await client.query(
        `UPDATE products SET stock = stock - $1
         WHERE id = $2 AND active = TRUE AND stock >= $1
         RETURNING id`,
        [item.quantity, item.productId],
      );
      if (stock.rowCount === 0) {
        throw new ValidationError({
          [`items[${index}].productId`]: `Product ${item.productId} is unknown, inactive or has too little stock.`,
        });
      }
      // The price comes from the products table at this moment - never from the client.
      await client.query(
        `INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, line_total)
         SELECT $1::integer, p.id, $2::integer, p.price, p.price * $2::integer
         FROM products p WHERE p.id = $3`,
        [saleId, item.quantity, item.productId],
      );
    }

    // The total is computed by the database from the stored lines.
    await client.query(
      `UPDATE sales
       SET total = (SELECT COALESCE(SUM(line_total), 0) FROM sale_items WHERE sale_id = $1)
       WHERE id = $1`,
      [saleId],
    );

    await client.query('COMMIT');
    return saleId;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release(); // always return the connection to the pool
  }
}
