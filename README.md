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
psql -U postgres -d salesdb -f server/db/seed-analytics.sql

cd server && cp .env.example .env && npm install && npm run dev     # terminal 1
cd client && cp .env.example .env && npm install && npm run dev     # terminal 2, from the repository root
```

Development accounts: admin@salesplatform.example / Admin123! and sales@salesplatform.example / Sales123!

## Tests

```bash
createdb -U postgres salesdb_test         # once; the tests wipe and reseed it
cd server && npm test                     # API integration tests (Vitest + Supertest)
cd client && npm test                     # component tests (Vitest + Testing Library)
```

## Production

- Front end: `cd client && npm run build` (type-check, then bundle to `client/dist`)
- Configuration: `server/.env.production.example`, `client/.env.production.example`
- Hosting: `render.yaml` (API), `client/vercel.json` (front end), managed PostgreSQL
- Steps and live URLs: `docs/DEPLOYMENT.md`; hardening: `server/docs/SECURITY-CHECKLIST.md`

Saved requests: `server/docs/sales-platform.postman_collection.json`.

## Reports

| Endpoint | Query | Metric |
|----------|-------|--------|
| GET /api/reports/summary?days=90 | SUM, COUNT, COUNT DISTINCT, AVG | revenue, orders, active customers, average order value |
| GET /api/reports/sales-by-period?days=90&bucket=week | date_trunc + GROUP BY | revenue per day/week/month |
| GET /api/reports/top-products?days=90&limit=5 | GROUP BY + RANK() | best sellers by revenue |
| GET /api/reports/sales-by-customer?days=90&limit=10 | GROUP BY + RANK() | customers ranked by revenue |
| GET /api/reports/product-performance?days=90 | LEFT JOIN + window SUM | every product with its revenue share |

The Reports page shows KPI stat tiles, a revenue trend line, a top-products bar chart and a
ranked customer table. It reflows to one column on a phone, uses landmarks and labelled
controls, gives every chart a text alternative, and meets WCAG AA contrast.

Saved requests: `server/docs/sales-platform.postman_collection.json`.

## Authentication and roles

```
POST /api/auth/login -> verify salted scrypt hash -> signed token { sub, role, name }
client stores token -> apiClient sends "Authorization: Bearer <token>" on every call
server: requireAuth (who are you? 401)  ->  requireRole('admin') (may you? 403)
client: ProtectedRoute (signed in?) -> role-aware NavBar and hidden admin controls
```

| Action | admin | sales |
|--------|-------|-------|
| Read customers, products, sales | yes | yes |
| Create/edit customers, record sales | yes | yes |
| Delete customers | yes | no (403) |
| Create/edit/delete products, Products page | yes | no (403) |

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

| Method | Path | Auth | Success | Failure |
|--------|------|------|---------|---------|
| POST | /api/auth/register | public | 201 { user, token } | 400, 409 |
| POST | /api/auth/login | public | 200 { user, token } | 400, 401 |
| GET | /api/auth/me | token | 200 user | 401 |
| GET/POST | /api/customers | token | 200 / 201 | 400, 401, 409 |
| GET/PUT | /api/customers/:id | token | 200 | 400, 401, 404 |
| DELETE | /api/customers/:id | admin | 204 | 401, 403, 404 |
| GET | /api/products(/:id) | token | 200 | 401, 404 |
| POST/PUT/DELETE | /api/products(/:id) | admin | 201 / 200 / 204 | 400, 401, 403 |
| GET | /api/sales(/:id) | token | 200 | 401, 404 |
| POST | /api/sales | token | 201 | 400, 401 |

Saved requests: `server/docs/sales-platform.postman_collection.json`.

## Status

Lab 19 complete: tested, hardened, and deployed as one working hosted system.
