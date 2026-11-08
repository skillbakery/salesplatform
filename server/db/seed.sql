-- Development seed data. Run AFTER schema.sql:
--   psql -U postgres -d salesdb -f server/db/seed.sql
-- All people, companies and figures are fictional.

-- Development accounts. The hashes are salted scrypt hashes (Lab 17):
--   admin@salesplatform.example / Admin123!     sales@salesplatform.example / Sales123!
INSERT INTO users (name, email, password_hash, role) VALUES
  ('Avery Admin', 'admin@salesplatform.example',
   'scrypt:5f1c2a9e7b3d4c8a1e6f0b2d9c7a4e31:2410835d0de42af90b05bdd008f38aacaac19ee176ea683ca79a5f909a510a8a323cb16f674398f41326fc556873cd05d026885cbbffb52a22c504f4914d0790',
   'admin'),
  ('Sam Seller', 'sales@salesplatform.example',
   'scrypt:a83e5d27c19b4f60e2d7c5b18a9f3e04:3f88302f59b5e74ade401eac3ada8dca52daf2d75054f53acbf19ae7897a7909e1dc9dde8fc38430aae3af660852e8648ed067b2145bc2309e5802335a584512',
   'sales');

INSERT INTO customers (name, email, phone, company, status) VALUES
  ('Amara Okafor',    'amara@brightline.example',   '5550142233', 'Brightline Retail', 'active'),
  ('Diego Marquez',   'diego@northwind.example',    '5550178812', 'Northwind Traders', 'active'),
  ('Hannah Lee',      'hannah@cobaltco.example',    '5550113390', 'Cobalt & Co',       'inactive'),
  ('Ivan Petrov',     'ivan@summitgear.example',    '5550166741', 'Summit Gear',       'active'),
  ('Priya Natarajan', 'priya@lumenlabs.example',    '5550190057', 'Lumen Labs',        'active'),
  ('Samuel Osei',     'samuel@harborfoods.example', '5550134468', 'Harbor Foods',      'inactive'),
  ('Chloe Martin',    'chloe@pinecrest.example',    '5550152279', 'Pinecrest Studio',  'active'),
  ('Kenji Watanabe',  'kenji@orbitalsys.example',   '5550187730', 'Orbital Systems',   'active');

INSERT INTO products (sku, name, price, stock) VALUES
  ('DSK-100', 'Standing Desk',          499.00, 25),
  ('CHR-210', 'Ergonomic Chair',        289.50, 40),
  ('MON-270', '27-inch Monitor',        239.99, 60),
  ('KBD-055', 'Mechanical Keyboard',     89.00, 120),
  ('MSE-030', 'Wireless Mouse',          34.50, 200),
  ('LMP-015', 'LED Desk Lamp',           42.00, 75),
  ('HDS-090', 'Noise-Cancelling Headset', 159.00, 50),
  ('DCK-120', 'Laptop Docking Station', 129.00, 35),
  ('CAB-005', 'USB-C Cable Pack',        19.99, 300),
  ('WBD-180', 'Whiteboard Panel',       118.00, 20);

-- Two sales, each a header plus its line items. Dates are relative to "now"
-- so the data always looks recent. Totals equal the sum of line_total.
INSERT INTO sales (customer_id, user_id, sale_date, total) VALUES
  (1, 2, now() - INTERVAL '6 days', 1078.00),
  (4, 2, now() - INTERVAL '2 days',  672.48);

INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, line_total) VALUES
  (1, 1, 1, 499.00, 499.00),
  (1, 2, 2, 289.50, 579.00),
  (2, 3, 2, 239.99, 479.98),
  (2, 4, 1,  89.00,  89.00),
  (2, 5, 3,  34.50, 103.50);

-- Check: sale 1 = 499.00 + 579.00 = 1078.00 ; sale 2 = 479.98 + 89.00 + 103.50 = 672.48
