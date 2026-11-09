import pg from 'pg';
import { env } from '../config/env.js';

// One pool for the whole process. It opens connections on demand, reuses idle
// ones, and caps how many exist at once - opening a connection per request
// would be slow and could exhaust the database.
export const pool = new pg.Pool({
  connectionString: env.databaseUrl,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});

// An idle connection can fail (e.g. the database restarts). Log it; don't crash.
pool.on('error', (err) => {
  console.error('Unexpected error on an idle database connection:', err.message);
});

export async function checkDatabase() {
  try {
    await pool.query('SELECT 1');
    return 'up';
  } catch {
    return 'down';
  }
}
