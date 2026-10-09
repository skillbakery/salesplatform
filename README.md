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

## Component map

```
App
  Header
  NavBar
  Sidebar
  DashboardPage
    SummaryCard x 4
    CustomerSection
  Footer
```

- `components/layout/` - shared page frame (Header, NavBar, Sidebar, Footer)
- `components/dashboard/` - feature components for the dashboard

## Status

Lab 2 complete: static page frame built from single-purpose components.
