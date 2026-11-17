import { pool } from '../db/pool.js';

const PUBLIC_COLUMNS = 'id, name, email, role';

// Only the login path ever reads password_hash; nothing else selects it.
export async function findUserForLogin(email) {
  const { rows } = await pool.query(
    `SELECT ${PUBLIC_COLUMNS}, password_hash AS "passwordHash" FROM users WHERE email = $1`,
    [email],
  );
  return rows[0] ?? null;
}

export async function findUserById(id) {
  const { rows } = await pool.query(`SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createUser({ name, email, passwordHash }) {
  // Self-registration always creates a sales user. Administrators are provisioned, not self-made.
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'sales')
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash],
  );
  return rows[0];
}
