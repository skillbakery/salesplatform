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
# 1. database
createdb -U postgres salesdb
psql -U postgres -d salesdb -f server/db/schema.sql
psql -U postgres -d salesdb -f server/db/seed.sql

# 2. API  (terminal 1)
cd server
cp .env.example .env      # set DATABASE_URL; CLIENT_ORIGIN=http://localhost:5173
npm install
npm run dev               # http://localhost:3000

# 3. client  (terminal 2)
cd client
cp .env.example .env      # VITE_API_BASE_URL=http://localhost:3000/api  (or /api for the proxy)
npm install
npm run dev               # http://localhost:5173
```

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
| GET | /health | 200 (reports database up/down) | - |
| GET | /api/customers?search=&status=&sort= | 200 | 400 bad status/sort |
| GET | /api/customers/:id | 200 | 400, 404 |
| POST | /api/customers | 201 | 400, 409 duplicate email |
| PUT | /api/customers/:id | 200 | 400, 404, 409 |
| DELETE | /api/customers/:id | 204 | 400 has sales, 404 |
| GET/POST | /api/products | 200 / 201 | 400, 409 duplicate SKU |
| GET/PUT/DELETE | /api/products/:id | 200 / 200 / 204 | 400, 404 |
| GET | /api/sales | 200 | - |

Sort keys: `name`, `-name`, `company`, `-company`, `newest`, `oldest`.
A lost database connection returns 503.

Saved requests: `server/docs/sales-platform.postman_collection.json`.

## Status

Lab 15 complete: the customer feature runs live from React through Express to PostgreSQL.
