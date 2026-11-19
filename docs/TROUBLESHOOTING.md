# Cross-stack troubleshooting log

Isolate the failing layer before changing any code. Work outward from the symptom.

| Hop | Question | Tool |
|-----|----------|------|
| 1. Browser UI | What exactly is wrong on screen? | The page, the console |
| 2. Request | Did the request leave? Which URL, method, headers, body? | DevTools Network tab |
| 3. Response | Which status and envelope came back? | Network tab, Postman/Thunder Client |
| 4. Server | Did the route run? What did the log line say? | Server terminal, requestLogger |
| 5. SQL | Does the database hold what the API claims? | psql |

## Log

| Symptom | Failing layer | Evidence | Root cause | Fix | Re-test |
|---------|---------------|----------|------------|-----|---------|
| Sales history showed blank customer names | API response shape | Network tab: rows carried `customer_name`; client reads `customerName` | SQL alias lost its quotes in `saleService.listSales` | Restored `AS "customerName"` | History shows names; `sales.test.js` passes |
