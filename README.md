# Sales Management Platform

A full-stack business application for recording customers, products and sales,
built one lab at a time across the React & Node.js Full-Stack Web Development
course.

## Tiers

| Tier | Technology | Folder | Responsibility |
|------|------------|--------|----------------|
| Presentation | React (Vite) | `client/` | Renders the interface in the browser and reacts to the user |
| Application | Node.js + Express | `server/` (from Lab 10) | Receives HTTP requests, applies business rules, returns JSON |
| Data | PostgreSQL | `server/db/` (from Lab 13) | Stores customers, products and sales permanently |

## Run the client

```bash
cd client
npm install
npm run dev
```

Open the address Vite prints (normally http://localhost:5173).

## Folder layout

```
sales-platform/
  client/
    src/
      components/   reusable interface pieces
      pages/        one file per routed view
      services/     code that talks to the API
      hooks/        custom React hooks
      context/      shared application state providers
  README.md
  .gitignore
```

## Status

Lab 1 complete: repository, toolchain and client scaffold.
