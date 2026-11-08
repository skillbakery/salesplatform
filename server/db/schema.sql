-- Sales Management Platform - database schema
-- Run against the salesdb database:   psql -U postgres -d salesdb -f server/db/schema.sql
-- Safe to re-run: tables are dropped (children first) and recreated.

DROP TABLE IF EXISTS sale_items;
DROP TABLE IF EXISTS sales;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS users;

-- People who sign in to the platform (authentication arrives in Lab 17).
CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT         NOT NULL,
  role          VARCHAR(20)  NOT NULL DEFAULT 'sales'
                CHECK (role IN ('admin', 'sales')),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- The businesses we sell to.
CREATE TABLE customers (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(255) NOT NULL UNIQUE,
  phone      VARCHAR(20)  NOT NULL DEFAULT '',
  company    VARCHAR(150) NOT NULL DEFAULT '',
  status     VARCHAR(10)  NOT NULL DEFAULT 'active'
             CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- What we sell. price is NUMERIC: exact decimal arithmetic for money.
CREATE TABLE products (
  id         SERIAL PRIMARY KEY,
  sku        VARCHAR(30)   NOT NULL UNIQUE,
  name       VARCHAR(150)  NOT NULL,
  price      NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  stock      INTEGER       NOT NULL DEFAULT 0 CHECK (stock >= 0),
  active     BOOLEAN       NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ   NOT NULL DEFAULT now()
);

-- One row per sale: the header. Many sales belong to one customer.
CREATE TABLE sales (
  id          SERIAL PRIMARY KEY,
  customer_id INTEGER       NOT NULL REFERENCES customers(id),
  user_id     INTEGER       REFERENCES users(id),
  sale_date   TIMESTAMPTZ   NOT NULL DEFAULT now(),
  total       NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (total >= 0)
);

-- One row per product line on a sale. Deleting a sale deletes its lines.
CREATE TABLE sale_items (
  id         SERIAL PRIMARY KEY,
  sale_id    INTEGER       NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  product_id INTEGER       NOT NULL REFERENCES products(id),
  quantity   INTEGER       NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(10,2) NOT NULL CHECK (unit_price >= 0),
  line_total NUMERIC(12,2) NOT NULL CHECK (line_total >= 0)
);

-- Indexes on the foreign keys we join and filter on most.
CREATE INDEX idx_sales_customer_id ON sales(customer_id);
CREATE INDEX idx_sale_items_sale_id ON sale_items(sale_id);
CREATE INDEX idx_sale_items_product_id ON sale_items(product_id);
