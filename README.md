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

## Run the client

```bash
cd client
npm install
npm run dev
```

## Run the server

```bash
cd server
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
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
| GET | /health | 200 | - |
| GET | /api/customers?search=&status= | 200 | - |
| GET | /api/customers/:id | 200 | 404 |
| POST | /api/customers | 201 | 400 (field details) |
| PUT | /api/customers/:id | 200 | 400, 404 |
| DELETE | /api/customers/:id | 204 | 404 |

Saved requests: `server/docs/sales-platform.postman_collection.json`.

## Status

Lab 13 complete: five-table schema with keys and constraints, seed data, query file.
The API still serves the in-memory array; Lab 14 connects it to salesdb.
