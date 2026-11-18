import { pool } from '../db/pool.js';

// Every report is ONE grouped aggregate query: the database scans the rows and
// returns only the totals. All money is cast to float8 and all counts to int so
// the JSON carries numbers (pg returns NUMERIC and BIGINT as strings).

const RANGE = `sale_date >= now() - make_interval(days => $1)`;

// Allowed time buckets. The chosen word is inserted from THIS map, never from input.
export const BUCKETS = { day: 'day', week: 'week', month: 'month' };

// KPIs: revenue, order count, active customers, average order value.
export async function getSummary(days) {
  const { rows } = await pool.query(
    `SELECT COALESCE(SUM(total), 0)::float8               AS revenue,
            COUNT(*)::int                                  AS "orderCount",
            COUNT(DISTINCT customer_id)::int               AS "activeCustomers",
            COALESCE(ROUND(AVG(total), 2), 0)::float8      AS "averageOrderValue",
            (SELECT COUNT(*)::int FROM products WHERE active) AS "productCount"
     FROM sales
     WHERE ${RANGE}`,
    [days],
  );
  return rows[0];
}

// Bucketing: date_trunc rounds every sale_date down to the start of its period.
export async function getSalesByPeriod(days, bucket) {
  const unit = BUCKETS[bucket] ?? BUCKETS.week;
  const { rows } = await pool.query(
    `SELECT date_trunc('${unit}', sale_date) AS "periodStart",
            SUM(total)::float8                AS revenue,
            COUNT(*)::int                     AS "orderCount"
     FROM sales
     WHERE ${RANGE}
     GROUP BY 1
     ORDER BY 1`,
    [days],
  );
  return rows;
}

// Ranking: RANK() numbers the grouped rows by revenue; ties share a rank.
export async function getTopProducts(days, limit) {
  const { rows } = await pool.query(
    `SELECT p.id,
            p.name,
            SUM(si.quantity)::int                               AS units,
            SUM(si.line_total)::float8                          AS revenue,
            RANK() OVER (ORDER BY SUM(si.line_total) DESC)::int AS rank
     FROM sale_items si
     JOIN sales s    ON s.id = si.sale_id
     JOIN products p ON p.id = si.product_id
     WHERE s.${RANGE}
     GROUP BY p.id, p.name
     ORDER BY revenue DESC, p.name
     LIMIT $2`,
    [days, limit],
  );
  return rows;
}

export async function getSalesByCustomer(days, limit) {
  const { rows } = await pool.query(
    `SELECT c.id,
            c.name,
            c.company,
            COUNT(s.id)::int                               AS "orderCount",
            SUM(s.total)::float8                           AS revenue,
            RANK() OVER (ORDER BY SUM(s.total) DESC)::int  AS rank
     FROM sales s
     JOIN customers c ON c.id = s.customer_id
     WHERE s.${RANGE}
     GROUP BY c.id, c.name, c.company
     ORDER BY revenue DESC, c.name
     LIMIT $2`,
    [days, limit],
  );
  return rows;
}

// Every product - including ones that sold nothing - with its share of revenue.
export async function getProductPerformance(days) {
  const { rows } = await pool.query(
    `SELECT p.id,
            p.sku,
            p.name,
            COALESCE(SUM(si.quantity), 0)::int        AS units,
            COALESCE(SUM(si.line_total), 0)::float8   AS revenue,
            COALESCE(ROUND(100 * SUM(si.line_total) / NULLIF(SUM(SUM(si.line_total)) OVER (), 0), 1), 0)::float8
                                                      AS "revenueShare"
     FROM products p
     LEFT JOIN sale_items si
            ON si.product_id = p.id
           AND si.sale_id IN (SELECT id FROM sales WHERE ${RANGE})
     GROUP BY p.id, p.sku, p.name
     ORDER BY revenue DESC, p.name`,
    [days],
  );
  return rows;
}
