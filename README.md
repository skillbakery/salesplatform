# Sales Management Platform

A full-stack business application for recording customers, products and sales,
built one lab at a time across the React & Node.js Full-Stack Web Development
course.

## Tiers

| Tier | Technology | Folder | Responsibility |
|------|------------|--------|----------------|
| Presentation | React + TypeScript (Vite) | `client/` | Renders the interface in the browser and reacts to the user |
| Application | Node.js + Express | `server/` | Receives HTTP requests, applies business rules, returns JSON |
| Data | PostgreSQL | `server/db/` | Stores customers, products and sales permanently |

## Run everything locally

```bash
createdb -U postgres salesdb
psql -U postgres -d salesdb -f server/db/schema.sql
psql -U postgres -d salesdb -f server/db/seed.sql

cd server && cp .env.example .env && npm install && npm run dev     # terminal 1
cd client && cp .env.example .env && npm install && npm run dev     # terminal 2, from the repository root
```

## Sales: one header, many lines

```
SaleForm (customer + lines, live total)
  -> POST /api/sales { customerId, items: [ { productId, quantity } ] }
  -> validateSale (whole payload)
  -> saleService.createSale: BEGIN
       check customer -> INSERT sales header
       per line: take stock -> INSERT sale_items at the CURRENT product price
       UPDATE sales.total = SUM(line_total)
     COMMIT   (any failure -> ROLLBACK: nothing is saved)
```

Check totals: `psql -U postgres -d salesdb -f server/db/verify-sales.sql`

## One round trip

```
CustomerForm (React) -> useCustomers mutation -> customerService.createCustomer
  -> apiClient.request  --HTTP POST /api/customers-->  Express: cors -> json -> validateCustomer
  -> customerController.createCustomer -> customerService (SQL INSERT ... RETURNING)
  -> PostgreSQL row -> { success, data } -> query cache invalidated -> list refetches
```

Locate a fault by checking each hop: the browser Network tab (request sent? status?),
the server log line (request received? status?), then SQL in psql (row present?).

## Server layers

```
routes/       declare: method + path -> controller
controllers/  orchestrate: read request, call service, send reply
services/     own the SQL: parameterized queries only
db/pool.js    one shared connection pool
```

## Request pipeline

```
request -> requestLogger -> cors -> express.json -> router -> [validateCustomer] -> controller
                                                    \-> notFound -> errorHandler -> response
```

## Response envelope

Success: `{ "success": true, "data": ... }` - Failure: `{ "success": false, "error": { "message": "...", "details": { ... } } }`

## API

| Method | Path | Success | Failure |
|--------|------|---------|---------|
| GET | /health | 200 | - |
| GET/POST | /api/customers | 200 / 201 | 400, 409 |
| GET/PUT/DELETE | /api/customers/:id | 200 / 200 / 204 | 400, 404, 409 |
| GET/POST | /api/products | 200 / 201 | 400, 409 |
| GET/PUT/DELETE | /api/products/:id | 200 / 200 / 204 | 400, 404 |
| GET | /api/sales | 200 (history, customer name joined) | - |
| GET | /api/sales/:id | 200 (header + items) | 400, 404 |
| POST | /api/sales | 201 (created sale with items) | 400 (rolled back) |

Saved requests: `server/docs/sales-platform.postman_collection.json`.

## Status

Lab 16 complete: transactional sales from form to database and back.
