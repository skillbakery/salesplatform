-- The four questions from Lab 13, answered in SQL.
-- Run:  psql -U postgres -d salesdb -f server/db/queries.sql

-- Q1. Every customer, alphabetically.
SELECT id, name, email, company, status
FROM customers
ORDER BY name;

-- Q2. One customer by id.
SELECT id, name, email, phone, company, status
FROM customers
WHERE id = 4;

-- Q3. All line items for one sale, with the product name joined in.
SELECT si.id, p.sku, p.name AS product, si.quantity, si.unit_price, si.line_total
FROM sale_items si
JOIN products p ON p.id = si.product_id
WHERE si.sale_id = 2
ORDER BY si.id;

-- Q4. The number of sales per customer - including customers with none.
SELECT c.id, c.name, COUNT(s.id) AS sale_count
FROM customers c
LEFT JOIN sales s ON s.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY sale_count DESC, c.name;

-- Changing data (try these, then restore by running schema.sql followed by seed.sql):
-- UPDATE customers SET status = 'inactive' WHERE id = 2;
-- DELETE FROM customers WHERE id = 8;           -- works: no sales reference it
-- DELETE FROM customers WHERE id = 1;           -- fails: sales row 1 references it (foreign key)
