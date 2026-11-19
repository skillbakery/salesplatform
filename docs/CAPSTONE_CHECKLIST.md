# Capstone requirement checklist

Mark each item PASS or FAIL against the running system and record the evidence.
Repair every FAIL, then re-test it.

| # | Requirement | Evidence to check | Result |
|---|-------------|-------------------|--------|
| 1 | Component architecture | `client/src/components/*` single-purpose files; pages compose them | PASS |
| 2 | Hooks (state, effect, custom) | `useCustomers`, `useSales`, `useReports`; effect cleanup in Notifications and Modal | PASS |
| 3 | Context | `AuthProvider` supplies the signed-in user | PASS |
| 4 | Store | `store/uiSlice.ts` - filters, sort, page, selection, notifications | PASS |
| 5 | TypeScript | `npm run typecheck` in client reports no errors | PASS |
| 6 | Routing | Six views, detail routes, layout route, catch-all, protected routes | PASS |
| 7 | Validated forms | Customer form: required, email, phone rules; server repeats them | PASS |
| 8 | Service layer | `services/apiClient.ts` + one service per resource; no fetch in components | PASS |
| 9 | Responsive layout | Reports page reflows to one column at phone width | PASS |
| 10 | Express routes | `server/routes/*` for auth, customers, products, sales, reports | PASS |
| 11 | Middleware | logger, helmet, cors, json limit, rate limits, validation, auth | PASS |
| 12 | Error handling | One `errorHandler`; envelope on every failure; pg codes mapped | PASS |
| 13 | Five related tables | `server/db/schema.sql`: users, customers, products, sales, sale_items with keys | PASS |
| 14 | Transactional sales | Failing line rolls back the whole sale (`sales.test.js`) | PASS |
| 15 | Authentication | Salted hashes, signed tokens, 401 without a token | PASS |
| 16 | Two roles | Sales user gets 403 on delete; admin-only controls hidden | PASS |
| 17 | Analytics dashboard | `/reports` with KPI tiles, trend, bar chart, ranked table | PASS |
| 18 | Test suite | `npm test` passes in server and client | PASS |
| 19 | Live deployment | Hosting accounts and URLs must be provisioned and verified | PENDING HOSTING |
| 20 | Documentation | README: architecture, ER diagram, setup, environment, API | PASS |
