-- Lab 16: prove every stored total equals the sum of its lines (expect zero rows).
SELECT s.id, s.total, SUM(si.line_total) AS lines_sum
FROM sales s
JOIN sale_items si ON si.sale_id = s.id
GROUP BY s.id, s.total
HAVING s.total <> SUM(si.line_total);

-- And see the newest sale with its lines.
SELECT s.id AS sale_id, c.name AS customer, p.name AS product, si.quantity, si.unit_price, si.line_total, s.total
FROM sales s
JOIN customers c ON c.id = s.customer_id
JOIN sale_items si ON si.sale_id = s.id
JOIN products p ON p.id = si.product_id
WHERE s.id = (SELECT MAX(id) FROM sales)
ORDER BY si.id;
