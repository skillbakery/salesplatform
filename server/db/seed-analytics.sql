-- Lab 18: extra sales history so the reports have something to show.
-- Run AFTER schema.sql and seed.sql:
--   psql -U postgres -d salesdb -f server/db/seed-analytics.sql
-- Generates 140 sales spread over the last 180 days. setseed makes the
-- "random" choices repeatable, so every learner gets the same figures.

SELECT setseed(0.42);

DO $$
DECLARE
  sale_no    INTEGER;
  line_no    INTEGER;
  new_sale   INTEGER;
  pick       INTEGER;
  qty        INTEGER;
  line_count INTEGER;
BEGIN
  FOR sale_no IN 1..140 LOOP
    INSERT INTO sales (customer_id, user_id, sale_date, total)
    VALUES (
      (SELECT id FROM customers ORDER BY random() LIMIT 1),
      1 + floor(random() * 2)::int,
      now() - (random() * INTERVAL '180 days'),
      0
    )
    RETURNING id INTO new_sale;

    line_count := 1 + floor(random() * 3)::int;
    FOR line_no IN 1..line_count LOOP
      -- weight the catalogue so some products clearly outsell others
      pick := 1 + floor(power(random(), 1.8) * 10)::int;
      qty  := 1 + floor(random() * 4)::int;
      IF NOT EXISTS (SELECT 1 FROM sale_items WHERE sale_id = new_sale AND product_id = pick) THEN
        INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, line_total)
        SELECT new_sale, p.id, qty, p.price, p.price * qty FROM products p WHERE p.id = pick;
      END IF;
    END LOOP;

    UPDATE sales
    SET total = (SELECT COALESCE(SUM(line_total), 0) FROM sale_items WHERE sale_id = new_sale)
    WHERE id = new_sale;
  END LOOP;
END $$;

SELECT COUNT(*) AS sales_now, SUM(total) AS revenue_now FROM sales;
