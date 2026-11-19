# Deployment record

Fill in the bracketed values as you deploy. Never paste a password or secret here.

| Part | Host | URL |
|------|------|-----|
| Database | Neon (free PostgreSQL) | [project name only - no connection string] |
| API | Render (free web service) | https://[your-service].onrender.com |
| Front end | Vercel (Hobby) | https://[your-app].vercel.app |

## Order of operations

1. **Database** - create a Neon project and a database named `salesdb`. Copy the
   connection string (it ends `?sslmode=require`). From your machine run:
   `psql "<connection string>" -f server/db/schema.sql` then `seed.sql`
   (and `seed-analytics.sql` for report history).
2. **API** - on Render, create a Blueprint from the repository (`render.yaml`).
   Enter `DATABASE_URL`, a new `JWT_SECRET`, and `CLIENT_ORIGIN` (the Vercel URL -
   set it after step 3 if you don't know it yet). Wait for the deploy, then open
   `/health`: it must report `"database":"up"`.
3. **Front end** - on Vercel, import the repository with root directory `client`,
   framework Vite, and the environment variable `VITE_API_BASE_URL` =
   `https://[your-service].onrender.com/api`. Deploy.
4. **Join them** - set Render's `CLIENT_ORIGIN` to the exact Vercel URL and redeploy.
5. **Prove it** - open the Vercel URL, sign in as the seeded sales user, list
   customers, record a sale, open Reports. The free API sleeps when idle; the
   first request can take up to a minute.

## Verification

- [ ] `/health` on the API reports database up
- [ ] Sign-in works on the live front end
- [ ] A request without a token returns 401 on the live API
- [ ] Refreshing a deep link such as /customers/1 loads (SPA rewrite works)
