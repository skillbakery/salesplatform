# Sales Management Platform

A deployable full-stack business application for recording customers, products and
sales and reporting on them. React + TypeScript in the browser, an Express REST API
on Node.js, and PostgreSQL for storage - built incrementally across twenty labs as the
capstone of the React & Node.js Full-Stack Web Development course.

- **Local front end:** http://localhost:5173 (Docker option: http://localhost:8080)
- **Local API:** http://localhost:3000 (health: `/health`). Hosted deployment is pending.
- **Demo accounts (seed data):** admin@salesplatform.example / Admin123! - sales@salesplatform.example / Sales123!

## Features

- Customers: searchable, sortable, paginated table; create and edit in a validated form; detail view
- Products: catalogue with SKU, price and stock (administrators manage it)
- Sales: multi-line order form with a live total; saved in one database transaction; history and detail views
- Reports: KPI tiles, revenue trend, top products, ranked customers - responsive and accessible
- Security: salted password hashes, signed tokens, two roles enforced by the API and reflected in the UI,
  parameterized SQL, security headers, rate limits, secrets only in environment variables
- Quality: API integration tests and component tests; production build and hosted deployment

## Architecture

```mermaid
flowchart LR
  subgraph Browser
    UI[React components] --> Hooks[Query hooks + Redux store]
    Hooks --> Svc[services/*Service.ts]
    Svc --> Api[apiClient.ts - base URL, token, envelope]
  end
  Api -- HTTPS JSON --> MW
  subgraph Server[Express API]
    MW[helmet - cors - json - rate limit] --> Auth[requireAuth / requireRole]
    Auth --> R[routes] --> C[controllers] --> S[services - parameterized SQL]
    C -. errors .-> EH[errorHandler - envelope]
  end
  S --> Pool[(pg pool)] --> DB[(PostgreSQL)]
```

```
Browser (Vite build on Vercel)          API (Node + Express on Render)          Data (PostgreSQL on Neon)
components -> hooks -> services  ---->  middleware -> routes -> controllers ---> services -> pool -> tables
             query cache | store         requireAuth / requireRole               SQL with $n parameters
```

## Data model

```mermaid
erDiagram
  USERS ||--o{ SALES : "records"
  CUSTOMERS ||--o{ SALES : "places"
  SALES ||--|{ SALE_ITEMS : "contains"
  PRODUCTS ||--o{ SALE_ITEMS : "appears on"
  USERS {
    int id PK
    string email UK
    string password_hash
    string role
  }
  CUSTOMERS {
    int id PK
    string name
    string email UK
    string status
  }
  PRODUCTS {
    int id PK
    string sku UK
    string name
    numeric price
    int stock
  }
  SALES {
    int id PK
    int customer_id FK
    int user_id FK
    timestamptz sale_date
    numeric total
  }
  SALE_ITEMS {
    int id PK
    int sale_id FK
    int product_id FK
    int quantity
    numeric unit_price
    numeric line_total
  }
```

Integrity rules: unique emails and SKUs; `CHECK` constraints on status, role, price, stock
and quantity; foreign keys from sales to customers and users, and from sale_items to
sales (cascade delete) and products.

## Local setup

Prerequisites: Node.js LTS, PostgreSQL (with psql), Git.

```bash
git clone <repository-url> sales-platform && cd sales-platform

# Database
createdb -U postgres salesdb
psql -U postgres -d salesdb -f server/db/schema.sql
psql -U postgres -d salesdb -f server/db/seed.sql
psql -U postgres -d salesdb -f server/db/seed-analytics.sql

# API - terminal 1
cd server
cp .env.example .env            # Windows: Copy-Item .env.example .env ; then edit DATABASE_URL
npm install
npm run dev                     # http://localhost:3000/health

# Front end - terminal 2
cd client
cp .env.example .env
npm install
npm run dev                     # http://localhost:5173
```

## Environment variables

| Variable | Where | Required | Purpose |
|----------|-------|----------|---------|
| `PORT` | server | no (3000) | Port the API listens on |
| `APP_ENV` | server | no (development) | `development`, `test` or `production` |
| `DATABASE_URL` | server | production | PostgreSQL connection string |
| `TEST_DATABASE_URL` | server | tests | Disposable database the tests reseed |
| `CLIENT_ORIGIN` | server | production | Exact front-end origin allowed by CORS |
| `JWT_SECRET` | server | production | Secret that signs tokens |
| `JWT_EXPIRES_IN` | server | no (8h) | Token lifetime |
| `TRUST_PROXY` | server | hosted | Number of proxies in front of the API |
| `VITE_API_BASE_URL` | client | yes | Base URL of the API, ending in `/api` |

## API reference

All replies use `{ "success": true, "data": ... }` or `{ "success": false, "error": { "message", "details?" } }`.

| Method | Path | Access | Success | Errors |
|--------|------|--------|---------|--------|
| GET | /health | public | 200 | - |
| POST | /api/auth/register | public | 201 { user, token } | 400, 409, 429 |
| POST | /api/auth/login | public | 200 { user, token } | 400, 401, 429 |
| GET | /api/auth/me | signed in | 200 | 401 |
| GET | /api/customers?search=&status=&sort= | signed in | 200 | 400, 401 |
| POST | /api/customers | signed in | 201 | 400, 401, 409 |
| GET / PUT | /api/customers/:id | signed in | 200 | 400, 401, 404, 409 |
| DELETE | /api/customers/:id | admin | 204 | 400, 401, 403, 404 |
| GET | /api/products, /api/products/:id | signed in | 200 | 401, 404 |
| POST / PUT / DELETE | /api/products(/:id) | admin | 201 / 200 / 204 | 400, 401, 403, 404, 409 |
| GET | /api/sales, /api/sales/:id | signed in | 200 | 401, 404 |
| POST | /api/sales | signed in | 201 | 400 (whole sale rolled back), 401 |
| GET | /api/reports/summary?days= | signed in | 200 | 400, 401 |
| GET | /api/reports/sales-by-period?days=&bucket= | signed in | 200 | 400, 401 |
| GET | /api/reports/top-products?days=&limit= | signed in | 200 | 400, 401 |
| GET | /api/reports/sales-by-customer?days=&limit= | signed in | 200 | 400, 401 |
| GET | /api/reports/product-performance?days= | signed in | 200 | 400, 401 |

Saved requests: `server/docs/sales-platform.postman_collection.json`.

## Scripts

| Folder | Command | Does |
|--------|---------|------|
| client | `npm run dev` / `npm run build` / `npm test` | dev server / type-check + production bundle / component tests |
| server | `npm run dev` / `npm start` / `npm test` / `npm run audit` | watch mode / production start / integration tests / dependency advisories |

## Project structure

```
client/src/  components (layout, dashboard, customers, sales, reports, charts, ui) - pages -
             routes - hooks - services - store - context - auth - types - utils - test
server/      config - routes - controllers - services - middleware - utils - db - tests - docs
docs/        DEPLOYMENT.md - CAPSTONE_CHECKLIST.md - DEMO_SCRIPT.md - TROUBLESHOOTING.md
```

## Release

Version 1.0.0 - see `CHANGELOG.md`. Tag: `v1.0.0`.
