-- Lab 18: the grouped aggregates behind each report, runnable in psql.

-- KPIs for the last 90 days
SELECT SUM(total) AS revenue, COUNT(*) AS orders, COUNT(DISTINCT customer_id) AS active_customers,
       ROUND(AVG(total), 2) AS average_order_value
FROM sales WHERE sale_date >= now() - INTERVAL '90 days';

-- Revenue bucketed by week
SELECT date_trunc('week', sale_date) AS week_start, SUM(total) AS revenue, COUNT(*) AS orders
FROM sales WHERE sale_date >= now() - INTERVAL '90 days'
GROUP BY 1 ORDER BY 1;

-- Top five products by revenue, ranked
SELECT p.name, SUM(si.quantity) AS units, SUM(si.line_total) AS revenue,
       RANK() OVER (ORDER BY SUM(si.line_total) DESC) AS rank
FROM sale_items si JOIN products p ON p.id = si.product_id
GROUP BY p.name ORDER BY revenue DESC LIMIT 5;
