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

## Database

```bash
createdb -U postgres salesdb
psql -U postgres -d salesdb -f server/db/schema.sql
psql -U postgres -d salesdb -f server/db/seed.sql
psql -U postgres -d salesdb -f server/db/queries.sql
```

Tables: `users`, `customers`, `products`, `sales` (header), `sale_items` (lines).

```
customers 1 ---< sales 1 ---< sale_items >--- 1 products
users     1 ---< sales
```

## Run the server

```bash
cd server
cp .env.example .env      # then set DATABASE_URL to your own password
npm install
npm run dev
```

## Server layers

```
routes/       declare: method + path -> controller
controllers/  orchestrate: read request, call service, send reply
services/     own the SQL: parameterized queries only
db/pool.js    one shared connection pool
```

## Run the client

```bash
cd client
npm install
npm run dev
```

## Request pipeline

```
request -> requestLogger -> express.json -> router -> [validateCustomer] -> controller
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

Lab 14 complete: every endpoint backed by parameterized SQL through a connection pool.
