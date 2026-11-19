# Security checklist (Lab 19)

| Weakness | Where it is closed | How to confirm |
|----------|-------------------|----------------|
| Injected SQL | Every service uses `$n` parameters; sort and bucket choices come from whitelists | `grep -rn "\${" server/services` shows only whitelisted fragments and `$${n}` placeholders; test "treats a SQL-looking search term as plain text" passes |
| Cross-site scripting | React escapes every `{value}` it renders; the app never uses `dangerouslySetInnerHTML`; helmet sets a Content-Security-Policy | `grep -rn dangerouslySetInnerHTML client/src` returns nothing |
| Exposed secrets | Secrets live only in environment variables; `.env` is git-ignored; only `*.example` files are committed; production refuses to start without its secrets | `git ls-files | grep "\.env"` lists only example files |
| Unrestricted request volume | `apiLimiter` (300 / 15 min) on `/api`, `loginLimiter` (10 / 15 min) on sign-in and register, 100 kb body limit | Send 11 bad sign-ins quickly: the 11th returns 429 |
| Leaky headers | `helmet()` adds security headers and removes `X-Powered-By` | Inspect any response's headers |
| Vulnerable dependencies | `npm run audit` in `server/`, `npm audit --omit=dev` in `client/` | No high or critical advisories, or each one recorded with its fix |
| Over-broad CORS | `cors({ origin: CLIENT_ORIGIN })` - one exact origin, never `*` | A request with another `Origin` gets no `Access-Control-Allow-Origin` header |
